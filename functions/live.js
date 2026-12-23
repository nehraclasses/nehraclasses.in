// /live.json: facts about the YouTube channel for the home page: the live or next public stream (timer),
// the subscriber count (YouTube rounds it to three digits) and the number of videos in the course playlists.
// Reply: {"ok": true, "live": {id, title} | null, "next": {id, title, start} | null, "subs": n, "lists": {playlistId: n},
//         "free": {playlistId: [free videos, all videos]} | null}.
// Without a key: {"ok": false}
import { json, withDb } from "./_shared.js";

const HANDLE = "NehraClasses";
// Course playlists on YouTube. Same ids as in the course list ("var C") in index.html.
const PLAYLISTS = ["PLCncMLS08qaU", "PLB2tEhhvGQOc", "PLZLDm-DQcr60"];
// Playlists in the "Free video classes" section. Same ids as "var FREE" in index.html.
const FREE_LISTS = [
  "PL9LY4jTSNS23_yo6XIyIFZeZKL7UlKm-V",
  "PL9LY4jTSNS20Og3LP3AVBo6GxT59Pkjqg",
  "PL9LY4jTSNS22SEsmIrwQNB4pTl0pFW_mE",
  "PL9LY4jTSNS20-4utxafRl3E7RTPNsc8sg",
  "PL9LY4jTSNS20c6JHm9mOg2wm3uMUvJEPy",
  "PL9LY4jTSNS20TUw719-NFKBkbcqVm_LwL",
  "PLCncMLS08qaU",
  "PLB2tEhhvGQOc",
];
const API = "https://www.googleapis.com/youtube/v3/";
const TTL = 300; // seconds between two checks of YouTube (5 of the 10,000 free units each)

async function yt(env, path, params) {
  const res = await fetch(API + path + "?" + new URLSearchParams(params), { headers: { "X-Goog-Api-Key": env.YOUTUBE_API_KEY } });
  if (!res.ok) throw new Error(`YouTube ${path} ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res.json();
}

const FREE_TTL = 21600; // the free videos are counted every 6 hours (about 20 units)

const ids = (list) => (list.items || []).map((i) => i.contentDetails.videoId);

export async function readChannel(env, now = Date.now()) {
  const ch = await yt(env, "channels", { part: "contentDetails,statistics", forHandle: HANDLE });
  const uploads = ch.items[0].contentDetails.relatedPlaylists.uploads;
  const st = ch.items[0].statistics || {};
  const subs = st.hiddenSubscriberCount ? 0 : Number(st.subscriberCount) || 0;
  const page = (playlistId) => yt(env, "playlistItems", { part: "contentDetails", playlistId, maxResults: "50" });
  // "UUMO" + channel id is the list of members-only videos. The timer is for free classes.
  const [all, members, pl] = await Promise.all([
    page(uploads),
    page(uploads.replace(/^UU/, "UUMO")).catch(() => ({})),
    yt(env, "playlists", { part: "contentDetails", id: PLAYLISTS.join(",") }).catch(() => ({})),
  ]);
  const lists = Object.fromEntries((pl.items || []).map((p) => [p.id, p.contentDetails.itemCount]));
  const paid = new Set(ids(members));
  const wanted = ids(all).filter((id) => !paid.has(id));
  if (!wanted.length) return { ok: true, live: null, next: null, subs, lists };
  const { items = [] } = await yt(env, "videos", { part: "snippet,liveStreamingDetails,status", id: wanted.join(",") });
  const pub = items.filter((v) => v.status.privacyStatus === "public");
  const live = pub.find((v) => v.snippet.liveBroadcastContent === "live");
  const next = pub
    .filter((v) => v.snippet.liveBroadcastContent === "upcoming" && v.liveStreamingDetails?.scheduledStartTime)
    .map((v) => ({ id: v.id, title: v.snippet.title, start: v.liveStreamingDetails.scheduledStartTime }))
    .filter((v) => Date.parse(v.start) > now - 30 * 60000) // skip streams that never started
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))[0];
  return { ok: true, live: live ? { id: live.id, title: live.snippet.title } : null, next: next || null, subs, lists };
}

async function allItems(env, playlistId) {
  const out = [];
  let pageToken = "";
  do {
    const r = await yt(env, "playlistItems", { part: "contentDetails,status", playlistId, maxResults: "50", ...(pageToken && { pageToken }) });
    out.push(...(r.items || []));
    pageToken = r.nextPageToken;
  } while (pageToken);
  return out;
}

export async function countFree(env) {
  const ch = await yt(env, "channels", { part: "id", forHandle: HANDLE });
  const members = await allItems(env, ch.items[0].id.replace(/^UC/, "UUMO"));
  // No members-only list means we cannot tell free from paid, so the page keeps its own numbers.
  if (!members.length) throw new Error("the members-only list is empty");
  const paid = new Set(members.map((i) => i.contentDetails.videoId));
  return Object.fromEntries(await Promise.all(FREE_LISTS.map(async (id) => {
    const seen = (await allItems(env, id)).filter((i) => ["public", "unlisted"].includes(i.status.privacyStatus));
    return [id, [seen.filter((i) => !paid.has(i.contentDetails.videoId)).length, seen.length]];
  })));
}

// Saved in row 2 of live_cache. If a count fails, the last good one stays until the next try.
async function freeCounts(env, db, now) {
  const mine = await db
    .prepare("INSERT INTO live_cache (id, t) VALUES (2, ?1) ON CONFLICT(id) DO UPDATE SET t = ?1 WHERE t < ?2 RETURNING id")
    .bind(now, now - FREE_TTL)
    .first();
  if (mine) {
    try {
      await db.prepare("UPDATE live_cache SET body = ? WHERE id = 2").bind(JSON.stringify(await countFree(env))).run();
    } catch (e) {
      console.error("free:", e);
    }
  }
  const row = await db.prepare("SELECT body FROM live_cache WHERE id = 2").first();
  return row && row.body ? JSON.parse(row.body) : null;
}

export async function onRequestGet({ env }) {
  if (!env.YOUTUBE_API_KEY || !env.DB) return json(200, { ok: false });
  try {
    return json(200, await withDb(env, async (db) => {
      const now = Math.floor(Date.now() / 1000);
      // Only the request that gets a row back asks YouTube. The others use the saved reply.
      const mine = await db
        .prepare("INSERT INTO live_cache (id, t) VALUES (1, ?1) ON CONFLICT(id) DO UPDATE SET t = ?1 WHERE t < ?2 RETURNING id")
        .bind(now, now - TTL)
        .first();
      if (mine) {
        try {
          const data = await readChannel(env);
          data.free = await freeCounts(env, db, now);
          await db.prepare("UPDATE live_cache SET body = ? WHERE id = 1").bind(JSON.stringify(data)).run();
          return data;
        } catch (e) {
          console.error("live:", e);
          // Do not keep showing an old reply when YouTube fails; the page uses the weekly timetable.
          await db.prepare("UPDATE live_cache SET body = NULL WHERE id = 1").run();
          return { ok: false };
        }
      }
      const row = await db.prepare("SELECT body FROM live_cache WHERE id = 1").first();
      return row && row.body ? JSON.parse(row.body) : { ok: false };
    }));
  } catch (e) {
    console.error("live:", e);
    return json(200, { ok: false });
  }
}
