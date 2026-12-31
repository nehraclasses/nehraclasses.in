// Small helpers for the private pages under /login.
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const ist = (iso) => new Date(Date.parse(iso) + 198e5).toISOString().slice(0, 16).replace("T", " "); // time in India

// A cell for Excel: a text that starts like a formula must not run; a phone number stays a text.
export const cell = (v) => {
  let s = String(v ?? "");
  if (/^\+\d+$/.test(s)) s = `="${s}"`;
  else if (/^\s*[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};
export const csv = (rows) => "\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
