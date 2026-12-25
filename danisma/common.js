// Shared by the patient page and the doctor page.
export const BASE = "https://nvvclaaprgxdwmuyccsd.supabase.co";
export const KEY = "sb_publishable_mBtItiqhPhx53wZwRVLeAQ__W6AAH80"; // public by design; grants no table access

export class ApiError extends Error {}

export async function api(action, data = {}, jwt, asBlob = false) {
  const headers = { "Content-Type": "application/json", apikey: KEY };
  if (jwt) headers.Authorization = "Bearer " + jwt;
  let res;
  try {
    res = await fetch(BASE + "/functions/v1/consult", {
      method: "POST",
      headers,
      body: JSON.stringify({ action, ...data }),
    });
  } catch {
    throw new ApiError("network");
  }
  if (res.ok && asBlob) return res.blob();
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(body.error || "server");
  return body;
}

export const $ = (sel, root = document) => root.querySelector(sel);

/** Builds an element. Text always goes in as text, never as HTML. */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else if (k in node && k !== "list") node[k] = v;
    else node.setAttribute(k, v);
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

export function show(id) {
  for (const s of document.querySelectorAll("[data-view]")) s.hidden = s.dataset.view !== id;
}

export function makeI18n(dict) {
  let lang = localStorage.getItem("danisma-lang") || "tr";
  if (!dict[lang]) lang = "tr";
  const t = (key) => dict[lang][key] ?? dict.tr[key] ?? key;
  const apply = () => {
    document.documentElement.lang = lang;
    for (const n of document.querySelectorAll("[data-t]")) n.textContent = t(n.dataset.t);
    for (const n of document.querySelectorAll("[data-tp]")) n.placeholder = t(n.dataset.tp);
    for (const b of document.querySelectorAll("[data-lang]")) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    }
  };
  const set = (next) => {
    if (!dict[next]) return;
    lang = next;
    localStorage.setItem("danisma-lang", next);
    apply();
  };
  return { t, set, apply, get lang() { return lang; } };
}

export const fmtDate = (iso, lang) =>
  new Date(iso).toLocaleString(lang === "en" ? "en-GB" : "tr-TR", { dateStyle: "medium", timeStyle: "short" });

export async function copyText(value, button, doneLabel) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const ta = el("textarea", { value });
    document.body.append(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  const old = button.textContent;
  button.textContent = doneLabel;
  setTimeout(() => (button.textContent = old), 1800);
}
