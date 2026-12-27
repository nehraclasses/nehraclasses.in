// Demo videos on YouTube, shown wherever the website describes NehraXterm or NehraXterm Pro.
// The picture is the thumbnail of the video, so a new thumbnail shows by itself. To change a video, change its id here.
export const VIDEO = {
  "nehraxterm-pro": { id: "reymkCBu_QE", name: "NehraXterm Pro", title: "NehraXterm Pro: Complete Guide" },
  nehraxterm: { id: "RM-unL3pU4c", name: "NehraXterm", title: "NehraXterm Full Guide: SSH, SFTP, RDP & Server Management in One App" },
};
const T = {
  en: { h: "Demo video", p: (n) => `See what ${n} can do`, go: "Play" },
  hi: { h: "डेमो वीडियो", p: (n) => `देखें कि ${n} क्या-क्या करता है`, go: "चलाएँ" },
};
/** Small picture with a text beside it. demo-video.js plays it in a pop-up; without JavaScript it is a link to YouTube. */
export function demoVideo(app, lang, esc) {
  const v = VIDEO[app], t = T[lang], i = `https://i.ytimg.com/vi/${v.id}`;
  return `<a class="demo-v" href="https://youtu.be/${v.id}" target="_blank" rel="noopener" data-demo="${v.id}" data-title="${esc(v.title)}"><img src="${i}/mqdefault.jpg" srcset="${i}/mqdefault.jpg 320w, ${i}/maxresdefault.jpg 1280w" sizes="230px" alt="" width="320" height="180" loading="lazy" decoding="async"><span><b>${t.h}</b><small>${esc(t.p(v.name))}</small><i>▶ ${t.go}</i></span></a>`;
}
