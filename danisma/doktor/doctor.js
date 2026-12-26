import { $, api, ApiError, BASE, copyText, el, fmtDate, KEY, makeI18n, show } from "../common.js";

const i18n = makeI18n({
  tr: {
    panel: "Doktor paneli",
    logout: "Çıkış",
    loginTitle: "Giriş yapın",
    email: "E-posta",
    password: "Parola",
    login: "Giriş yap",
    haveCode: "Kurulum kodum var, hesap oluşturacağım",
    haveAccount: "Hesabım var, giriş yapacağım",
    setupTitle: "Hesabınızı oluşturun",
    setupLead: "Bir kez yapılır. Sonraki girişlerde yalnızca e-posta ve parolanız yeterlidir.",
    code: "Kurulum kodu",
    yourName: "Adınız soyadınız",
    newPassword: "Yeni parola",
    passHint: "En az 10 karakter. Unutursanız sıfırlamak için siteyi yöneten kişiye başvurun.",
    createAccount: "Hesabı oluştur",
    requests: "Gelen dosyalar",
    empty: "Henüz dosya yok. Form bağlantısını arkadaşlarınıza gönderin; gelen dosyalar burada görünür.",
    copyForm: "Hasta formu bağlantısını kopyala",
    refresh: "Yenile",
    noKeyBanner: "Yapay zeka henüz bağlı değil (API anahtarı eklenmemiş). Dosyaları okuyup elle yanıt yazabilirsiniz.",
    back: "← Gelen dosyalar",
    demo: "ÖRNEK – gerçek hasta değil",
    st_new: "Yanıt bekliyor",
    st_answered: "Yanıtlandı",
    st_running: "Taslak hazırlanıyor",
    st_ready: "Taslak hazır",
    st_noai: "Yapay zeka izni yok",
    st_error: "Taslak hazırlanamadı",
    saidTitle: "Hastanın yazdıkları",
    contact: "İletişim",
    ageSex: "Yaş ve cinsiyet",
    female: "kadın",
    male: "erkek",
    diagnosis: "Tanı",
    treatments: "Yapılan tedaviler",
    question: "Sorusu",
    files: "Dosyalar",
    noFiles: "Dosya eklenmemiş",
    open: "Aç",
    aiNone: "Hasta dosyasının yapay zekaya gönderilmesine izin vermedi. Bu dosyayı yalnızca siz inceleyebilirsiniz.",
    aiRunning: "Yapay zeka dosyayı okuyor. Genellikle 1–2 dakika sürer; sayfa kendiliğinden yenilenir.",
    aiStart: "Taslak hazırla",
    aiAgain: "Taslağı yeniden hazırla",
    aiAgainConfirm: "Yeni taslak, onayladığınız ve reddettiğiniz maddelerin yerine geçecek. Devam edilsin mi?",
    summary: "Yapay zeka özeti",
    summaryHint: "Hata içerebilir. Karar vermeden önce raporlarla karşılaştırın.",
    redFlags: "Acil dikkat gerektirebilir",
    cardsTitle: "Öneriler",
    cardsHint: "Onayladığınız maddeler yanıt mektubuna eklenir. Reddettikleriniz hastaya gitmez.",
    k_treatment: "Tedavi", k_test: "Tetkik", k_outlook: "Beklenen seyir", k_question: "Hastaya soru", k_support: "Destek",
    c_high: "Güven: yüksek", c_medium: "Güven: orta", c_low: "Güven: düşük",
    why: "Gerekçe",
    evidence: "Dayanak (doğrulayın)",
    caveat: "Dikkat",
    sources: "Kaynaklar",
    noSource: "Kütüphanede bu maddeyi doğrudan destekleyen kaynak bulunamadı.",
    libUsed: "Numaralı kaynaklar açık erişimli (CC BY) kılavuz ve çalışmalardan gelir. NCCN bu kütüphanede yoktur.",
    libOff: "Kaynak kütüphanesine bu taslakta ulaşılamadı; öneriler kaynak kontrolü olmadan hazırlandı.",
    kb_guideline: "Kılavuz", kb_trial: "Randomize çalışma", kb_meta: "Meta-analiz",
    openPaper: "Makaleyi aç",
    patientText: "Hastaya yazılacak metin",
    approve: "Onayla", approved: "Onaylandı", reject: "Reddet", rejected: "Reddedildi",
    letterTitle: "Hastaya yanıt",
    letterAuto: "Onayladığınız maddelerden oluşur. İstediğiniz gibi düzeltebilirsiniz.",
    letterManual: "Metni elle değiştirdiniz; onaylarınız artık otomatik eklenmiyor.",
    letterBlank: "Yanıtınızı buraya yazın.",
    rebuild: "Onaylanan maddelerden yeniden oluştur",
    rebuildConfirm: "Elle yaptığınız değişiklikler silinecek. Devam edilsin mi?",
    saving: "Kaydediliyor…",
    saved: "Taslak kaydedildi",
    send: "Hastaya gönder",
    resend: "Güncellenmiş yanıtı gönder",
    sendConfirm: "Bu metin hastanın bağlantısında görünecek. Gönderilsin mi?",
    sentAt: "Gönderildi:",
    copyLetter: "Mektubu kopyala",
    copied: "Kopyalandı",
    notify: "WhatsApp'tan haber ver",
    notifyText: "Merhaba, yanıtım hazır. Formu gönderdiğinizde size verilen özel bağlantıdan okuyabilirsiniz.",
    remove: "Bu dosyayı kalıcı olarak sil",
    removeConfirm: "Kayıt, dosyalar ve yanıt kalıcı olarak silinecek. Hasta da artık yanıtı göremez. Devam edilsin mi?",
    h_treatment: "Tedavi", h_test: "Önerilen tetkikler", h_outlook: "Nasıl geçmesi beklenir", h_question: "Sizden öğrenmek istediklerim", h_support: "Destek",
    e_login: "E-posta veya parola yanlış.",
    e_bad_code: "Kurulum kodu geçersiz veya daha önce kullanılmış.",
    e_weak_password: "Parola 10 ile 72 karakter arasında olmalı.",
    e_email_exists: "Bu e-posta ile zaten bir hesap var. Giriş yapın.",
    e_setup_failed: "Hesap oluşturulamadı. E-posta adresini kontrol edin.",
    e_missing_code: "Kurulum kodunu yazın.",
    e_missing_name: "Adınızı yazın.",
    e_missing_email: "E-posta adresinizi yazın.",
    e_missing_reply: "Göndermeden önce yanıtı yazın.",
    e_forbidden: "Bu hesabın panele erişimi yok.",
    e_not_found: "Bu dosya bulunamadı. Hasta silmiş olabilir.",
    e_network: "Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.",
    e_server: "Bir sorun oluştu. Biraz sonra yeniden deneyin.",
    ai_no_key: "Yapay zeka henüz bağlı değil: API anahtarı eklenmemiş.",
    ai_bad_key: "API anahtarı kabul edilmedi. Anahtarı kontrol edin.",
    ai_no_credit: "API hesabında kredi kalmamış.",
    ai_daily_limit: "Günlük taslak sınırına ulaşıldı. Yarın yeniden deneyin.",
    ai_timeout: "Dosya çok uzun olduğu için süre yetmedi. Yeniden deneyin veya elle yanıtlayın.",
    ai_too_long: "Taslak çok uzadı ve tamamlanamadı. Yeniden deneyin.",
    ai_refused: "Yapay zeka bu dosya için taslak hazırlamadı. Elle yanıtlayabilirsiniz.",
    ai_busy: "Yapay zeka servisi şu an yoğun. Biraz sonra yeniden deneyin.",
    ai_bad_request: "Dosyalardan biri okunamadı (parolalı veya bozuk olabilir). Elle yanıtlayabilirsiniz.",
    ai_failed: "Taslak hazırlanamadı. Yeniden deneyin.",
  },
  en: {
    panel: "Doctor panel",
    logout: "Sign out",
    loginTitle: "Sign in",
    email: "Email",
    password: "Password",
    login: "Sign in",
    haveCode: "I have a setup code and want to create my account",
    haveAccount: "I have an account and want to sign in",
    setupTitle: "Create your account",
    setupLead: "You do this once. After that, you only need your email and password.",
    code: "Setup code",
    yourName: "Your full name",
    newPassword: "New password",
    passHint: "At least 10 characters. If you forget it, ask the person who runs the site to reset it.",
    createAccount: "Create account",
    requests: "Requests",
    empty: "No requests yet. Send the form link to your friends and their files will appear here.",
    copyForm: "Copy the patient form link",
    refresh: "Refresh",
    noKeyBanner: "AI is not connected yet (no API key has been added). You can still read files and write answers yourself.",
    back: "← Requests",
    demo: "EXAMPLE – not a real patient",
    st_new: "Waiting for an answer",
    st_answered: "Answered",
    st_running: "Preparing draft",
    st_ready: "Draft ready",
    st_noai: "No AI consent",
    st_error: "Draft failed",
    saidTitle: "What the patient wrote",
    contact: "Contact",
    ageSex: "Age and sex",
    female: "female",
    male: "male",
    diagnosis: "Diagnosis",
    treatments: "Treatment so far",
    question: "Question",
    files: "Files",
    noFiles: "No files attached",
    open: "Open",
    aiNone: "The patient did not agree to AI reading this file. Only you can review it.",
    aiRunning: "AI is reading the file. This usually takes 1–2 minutes; the page updates by itself.",
    aiStart: "Prepare draft",
    aiAgain: "Prepare the draft again",
    aiAgainConfirm: "The new draft will replace the points you approved and rejected. Continue?",
    summary: "AI summary",
    summaryHint: "May contain mistakes. Check it against the reports before deciding.",
    redFlags: "May need urgent attention",
    cardsTitle: "Suggestions",
    cardsHint: "Points you approve are added to the answer. Points you reject never reach the patient.",
    k_treatment: "Treatment", k_test: "Test", k_outlook: "Outlook", k_question: "Question for patient", k_support: "Support",
    c_high: "Confidence: high", c_medium: "Confidence: medium", c_low: "Confidence: low",
    why: "Why",
    evidence: "Evidence (verify)",
    caveat: "Watch for",
    sources: "Sources",
    noSource: "The library had no passage that directly supports this point.",
    libUsed: "Numbered sources come from open-access (CC BY) guidelines and studies. NCCN is not in this library.",
    libOff: "The source library could not be reached for this draft, so these points were not checked against sources.",
    kb_guideline: "Guideline", kb_trial: "Randomised trial", kb_meta: "Meta-analysis",
    openPaper: "Open the paper",
    patientText: "Text for the patient",
    approve: "Approve", approved: "Approved", reject: "Reject", rejected: "Rejected",
    letterTitle: "Answer to the patient",
    letterAuto: "Built from the points you approve. Edit it however you like.",
    letterManual: "You edited this text, so approvals are no longer added automatically.",
    letterBlank: "Write your answer here.",
    rebuild: "Rebuild from approved points",
    rebuildConfirm: "Your manual edits will be lost. Continue?",
    saving: "Saving…",
    saved: "Draft saved",
    send: "Send to patient",
    resend: "Send updated answer",
    sendConfirm: "This text will appear at the patient's link. Send it?",
    sentAt: "Sent:",
    copyLetter: "Copy letter",
    copied: "Copied",
    notify: "Notify on WhatsApp",
    notifyText: "Hello, my answer is ready. You can read it at the private link you received when you sent the form.",
    remove: "Delete this request permanently",
    removeConfirm: "The record, files and answer will be permanently deleted, and the patient will no longer see the answer. Continue?",
    e_login: "Wrong email or password.",
    e_bad_code: "This setup code is invalid or already used.",
    e_weak_password: "The password must be between 10 and 72 characters.",
    e_email_exists: "An account with this email already exists. Sign in instead.",
    e_setup_failed: "The account could not be created. Check the email address.",
    e_missing_code: "Enter the setup code.",
    e_missing_name: "Enter your name.",
    e_missing_email: "Enter your email address.",
    e_missing_reply: "Write the answer before sending.",
    e_forbidden: "This account has no access to the panel.",
    e_not_found: "This request was not found. The patient may have deleted it.",
    e_network: "The server could not be reached. Check your connection.",
    e_server: "Something went wrong. Try again shortly.",
    ai_no_key: "AI is not connected yet: no API key has been added.",
    ai_bad_key: "The API key was not accepted. Check the key.",
    ai_no_credit: "The API account has run out of credit.",
    ai_daily_limit: "The daily draft limit has been reached. Try again tomorrow.",
    ai_timeout: "The file was too long to finish in time. Try again or answer it yourself.",
    ai_too_long: "The draft got too long and could not be completed. Try again.",
    ai_refused: "The AI did not prepare a draft for this file. You can answer it yourself.",
    ai_busy: "The AI service is busy. Try again shortly.",
    ai_bad_request: "One of the files could not be read (it may be locked or damaged). You can answer it yourself.",
    ai_failed: "The draft could not be prepared. Try again.",
  },
});
const { t } = i18n;

// Headings inside the letter follow the patient's language, not the panel's.
const LETTER = {
  tr: { treatment: "Tedavi", test: "Önerdiğim tetkikler", outlook: "Nasıl geçmesi beklenir", question: "Sizden öğrenmek istediklerim", support: "Destek", sign: "Uzm. Dr. Ali Ölmezoğlu\nRadyasyon Onkolojisi" },
  en: { treatment: "Treatment", test: "Tests I suggest", outlook: "What to expect", question: "What I would like to ask you", support: "Support", sign: "Dr. Ali Ölmezoğlu\nRadiation Oncology" },
};
const KINDS = ["treatment", "test", "outlook", "support", "question"];

// ---------- session ----------

const store = {
  get: () => JSON.parse(localStorage.getItem("danisma-session") || "null"),
  set: (s) => s ? localStorage.setItem("danisma-session", JSON.stringify(s)) : localStorage.removeItem("danisma-session"),
};

async function auth(grant, body) {
  let res;
  try {
    res = await fetch(`${BASE}/auth/v1/token?grant_type=${grant}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: KEY },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError("network");
  }
  if (res.status >= 500 || res.status === 429) throw new ApiError("server");
  if (!res.ok) throw new ApiError("login");
  const s = await res.json();
  store.set({ access: s.access_token, refresh: s.refresh_token, until: Date.now() + (s.expires_in - 60) * 1000 });
}

let refreshing = null;
async function call(action, data, asBlob) {
  let s = store.get();
  if (!s) throw new ApiError("unauthorized");
  if (Date.now() > s.until) {
    refreshing ??= auth("refresh_token", { refresh_token: s.refresh }).finally(() => (refreshing = null));
    try {
      await refreshing;
    } catch (e) {
      if (e.message === "login") throw new ApiError("unauthorized");
      throw e;
    }
    s = store.get();
  }
  return api(action, data, s.access, asBlob);
}

function fail(box, e) {
  if (e.message === "unauthorized") {
    store.set(null);
    route();
    return;
  }
  const key = "e_" + e.message;
  box.textContent = t(key) === key ? t("e_server") : t(key);
  box.hidden = false;
}

// ---------- list ----------

let doctorName = "";
let listData = null;

function statusTags(c) {
  const tag = (cls, key) => el("span", { class: "tag " + cls }, t(key));
  const tags = [];
  if (c.is_demo) tags.push(tag("warn", "demo"));
  if (c.status === "answered") return [...tags, tag("ok", "st_answered")];
  if (!c.consent_ai) tags.push(tag("", "st_noai"));
  else if (c.ai_status === "running") tags.push(tag("", "st_running"));
  else if (c.ai_status === "done") tags.push(tag("", "st_ready"));
  else if (c.ai_status === "error") tags.push(tag("no", "st_error"));
  tags.push(tag("warn", "st_new"));
  return tags;
}

function drawList() {
  if (!listData) return;
  $("#nokey").hidden = listData.ai_ready;
  $("#empty").hidden = listData.cases.length > 0;
  $("#cases").replaceChildren(...listData.cases.map((c) =>
    el("li", {}, el("button", { type: "button", onclick: () => (location.hash = "d=" + c.id) },
      el("b", {}, c.name),
      el("span", { class: "hint" }, fmtDate(c.submitted_at, i18n.lang)),
      el("span", { class: "q" }, c.question),
      el("span", { class: "tags" }, statusTags(c))))));
}

async function loadList() {
  $("#listerror").hidden = true;
  try {
    listData = await call("list");
    doctorName = listData.doctor;
    $("#who").textContent = doctorName;
    drawList();
  } catch (e) {
    fail($("#listerror"), e);
  }
}

// ---------- one case ----------

let cur = null; // { c, files, decisions, manual }
let pollTimer = null;
let saveTimer = null;

async function loadCase(id) {
  clearTimeout(pollTimer);
  $("#caseerror").hidden = true;
  let data;
  try {
    data = await call("get", { id });
  } catch (e) {
    if (e.message === "unauthorized") return fail($("#caseerror"), e);
    show("list");
    await loadList();
    return fail($("#listerror"), e);
  }
  if (location.hash !== "#d=" + id) return; // moved on while loading
  const { case: c, files } = data;
  const cards = c.analysis?.cards ?? [];
  const saved = c.decisions?.length === cards.length ? c.decisions : null;
  cur = {
    c,
    files,
    decisions: cards.map((card, i) => ({ status: saved?.[i].status ?? null, text: saved?.[i].text ?? card.patient_text })),
  };
  const letter = c.reply_draft ?? c.reply ?? "";
  cur.manual = letter !== "" && letter !== buildLetter();
  $("#letter").value = letter || buildLetter();
  $("#savestate").textContent = "";
  drawCase();
  show("case");
  poll();
}

function poll() {
  clearTimeout(pollTimer);
  if (cur?.c.ai_status !== "running") return;
  const id = cur.c.id;
  pollTimer = setTimeout(async () => {
    try {
      const { case: c } = await call("get", { id });
      if (cur?.c.id !== id) return;
      if (c.ai_status !== "running") {
        await flushSave();
        return loadCase(id);
      }
    } catch { /* try again on the next tick */ }
    poll();
  }, 5000);
}

function buildLetter() {
  const { c, decisions } = cur;
  const a = c.analysis;
  if (!a || !decisions.some((d) => d.status === "approved")) return "";
  const words = LETTER[c.lang];
  const parts = [a.letter_opening];
  for (const kind of KINDS) {
    const texts = a.cards.flatMap((card, i) =>
      card.kind === kind && decisions[i].status === "approved" && decisions[i].text.trim() ? [decisions[i].text.trim()] : []);
    if (texts.length) parts.push(words[kind].toLocaleUpperCase(c.lang) + "\n" + texts.join("\n\n"));
  }
  parts.push(a.letter_closing, words.sign);
  return parts.join("\n\n");
}

function changed() {
  if (!cur.manual) $("#letter").value = buildLetter();
  drawLetterState();
  queueSave();
}

function queueSave() {
  $("#savestate").textContent = t("saving");
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushSave, 900);
}

async function flushSave() {
  if (!saveTimer) return;
  clearTimeout(saveTimer);
  saveTimer = null;
  const target = cur;
  try {
    await call("save", { id: target.c.id, decisions: target.decisions, reply_draft: $("#letter").value });
    if (cur === target && !saveTimer) $("#savestate").textContent = t("saved");
  } catch (e) {
    if (cur === target) {
      $("#savestate").textContent = "";
      fail($("#caseerror"), e);
    }
  }
}

function drawLetterState() {
  const hasCards = cur.decisions.length > 0;
  $("#letterhint").textContent = t(!hasCards ? "letterBlank" : cur.manual ? "letterManual" : "letterAuto");
  $("#rebuild").hidden = !(hasCards && cur.manual);
  const sent = cur.c.status === "answered";
  $("#sendreply").textContent = t(sent ? "resend" : "send");
  $("#sentnote").hidden = !sent;
  if (sent) $("#sentnote").textContent = `${t("sentAt")} ${fmtDate(cur.c.replied_at, i18n.lang)}`;
  // Only a link that opens WhatsApp with a neutral text; no health details in it.
  const digits = cur.c.contact.includes("@") ? "" : cur.c.contact.replace(/\D/g, "").replace(/^00/, "").replace(/^0(?=5\d{9}$)/, "90").replace(/^(?=5\d{9}$)/, "90");
  const wa = $("#whatsapp");
  wa.hidden = !(sent && digits.length >= 10);
  wa.href = `https://wa.me/${digits}?text=${encodeURIComponent(t("notifyText"))}`;
}

function drawCase() {
  if (!cur) return;
  const { c, files } = cur;
  $("#casehead").replaceChildren(
    el("h1", {}, c.name),
    el("p", { class: "hint" }, fmtDate(c.submitted_at, i18n.lang)),
    el("div", { class: "tags" }, statusTags(c)));

  const row = (key, value) => value ? [el("dt", {}, t(key)), el("dd", {}, value)] : [];
  const ageSex = [c.age, c.sex && t(c.sex)].filter((x) => x !== null && x !== "").join(", ");
  $("#said").replaceChildren(
    el("h2", {}, t("saidTitle")),
    el("dl", { class: "said" },
      row("question", c.question), row("ageSex", ageSex), row("diagnosis", c.diagnosis),
      row("treatments", c.treatments), row("contact", c.contact)),
    el("h3", {}, t("files")),
    files.length
      ? el("ul", { class: "files" }, files.map((f) =>
          el("li", {}, el("span", {}, f.name), el("button", { type: "button", onclick: () => openFile(f) }, t("open")))))
      : el("p", { class: "hint" }, t("noFiles")));

  drawAi();
  drawLetterState();
}

function drawAi() {
  const { c } = cur;
  const box = $("#ai");
  box.className = "";
  const button = (key, confirmFirst) =>
    el("button", { type: "button", onclick: () => analyse(confirmFirst) }, t(key));

  if (!c.consent_ai) return box.replaceChildren(el("p", { class: "note" }, t("aiNone")));
  if (c.ai_status === "running") return box.replaceChildren(el("p", { class: "note busy", role: "status" }, t("aiRunning")));

  const out = [];
  if (c.ai_status === "error") {
    const key = "ai_" + c.ai_error;
    out.push(el("p", { class: "error" }, t(key) === key ? t("ai_failed") : t(key)));
  }
  const a = c.analysis;
  if (!a) {
    out.push(el("div", { class: "actions" }, button("aiStart", false)));
  } else {
    if (a.red_flags.length) {
      out.push(el("div", { class: "error" }, el("h3", {}, t("redFlags")), el("ul", {}, a.red_flags.map((f) => el("li", {}, f)))));
    }
    out.push(el("div", { class: "panel" },
      el("h2", {}, t("summary")),
      el("p", {}, a.summary),
      el("table", { class: "facts" }, el("tbody", {}, a.key_facts.map((f) =>
        el("tr", {}, el("td", {}, f.label), el("td", {}, f.value), el("td", {}, f.source))))),
      el("p", { class: "hint" }, t("summaryHint"))));
    const lib = a.library?.status;
    out.push(el("div", {}, el("h2", {}, t("cardsTitle")), el("p", { class: "hint" }, t("cardsHint")),
      lib === "used" && el("p", { class: "hint" }, t("libUsed")),
      lib === "unavailable" && el("p", { class: "note" }, t("libOff"))));
    a.cards.forEach((_, i) => out.push(drawCard(i)));
    out.push(el("div", { class: "actions" }, button("aiAgain", true)));
  }
  box.className = "said";
  box.replaceChildren(...out);
}

// The exact passages the draft relied on, so a claim can be checked without leaving the page.
function drawSources(card) {
  const lib = cur.c.analysis.library;
  if (lib?.status !== "used") return null;
  const list = lib.passages.filter((p) => card.sources.includes(p.n));
  if (!list.length) return el("p", { class: "hint" }, t("noSource"));
  return el("details", { class: "sources" },
    el("summary", {}, `${t("sources")} (${list.length})`),
    list.map((p) => el("div", {},
      el("p", {}, el("b", {}, `[${p.n}] ${p.title}`)),
      el("p", { class: "hint" }, [t("kb_" + p.kind), p.journal, p.year].filter(Boolean).join(" · ")),
      el("blockquote", {}, p.body),
      el("a", { href: "https://pmc.ncbi.nlm.nih.gov/articles/" + encodeURIComponent(p.doc_id) + "/", target: "_blank", rel: "noopener noreferrer" }, t("openPaper")))));
}

function drawCard(i) {
  const card = cur.c.analysis.cards[i];
  const d = cur.decisions[i];
  const label = (key) => (t(key) === key ? "" : t(key));
  const set = (status) => {
    d.status = d.status === status ? null : status;
    const next = drawCard(i);
    node.replaceWith(next);
    $(status === "approved" ? ".approve" : ".reject", next).focus();
    changed();
  };
  const part = (key, value) => value ? [el("div", {}, el("dt", {}, t(key)), el("dd", {}, value))] : [];
  const rejected = d.status === "rejected";
  const node = el("article", { class: "card " + (d.status ?? "") },
    el("div", { class: "tags" },
      el("span", { class: "tag" }, label("k_" + card.kind)),
      el("span", { class: "tag " + ({ high: "ok", low: "no" }[card.confidence] ?? "warn") }, label("c_" + card.confidence))),
    el("h3", {}, card.title),
    !rejected && el("dl", {}, part("why", card.rationale), part("evidence", card.evidence), part("caveat", card.caveat)),
    !rejected && drawSources(card),
    !rejected && el("div", { class: "field" },
      el("label", { for: "txt" + i }, t("patientText")),
      el("textarea", {
        id: "txt" + i,
        rows: Math.min(9, Math.max(3, Math.ceil(d.text.length / 62))),
        maxLength: 4000,
        value: d.text,
        oninput: (e) => { d.text = e.target.value; changed(); },
      })),
    el("div", { class: "actions" },
      el("button", { type: "button", class: "approve", "aria-pressed": String(d.status === "approved"), onclick: () => set("approved") },
        d.status === "approved" ? "✓ " + t("approved") : t("approve")),
      el("button", { type: "button", class: "reject", "aria-pressed": String(rejected), onclick: () => set("rejected") },
        rejected ? "✕ " + t("rejected") : t("reject"))));
  return node;
}

async function openFile(f) {
  const tab = window.open("", "_blank"); // must happen during the click, or browsers block it
  try {
    const blob = await call("file", { id: f.id }, true);
    const url = URL.createObjectURL(new Blob([blob], { type: f.mime === "text/plain" ? "text/plain;charset=utf-8" : f.mime }));
    if (tab) tab.location.replace(url);
    else location.assign(url);
    setTimeout(() => URL.revokeObjectURL(url), 10 * 60 * 1000);
  } catch (e) {
    tab?.close();
    fail($("#caseerror"), e);
  }
}

async function analyse(confirmFirst) {
  if (confirmFirst && !confirm(t("aiAgainConfirm"))) return;
  const id = cur.c.id;
  try {
    if (!cur.manual) $("#letter").value = ""; // it was built from the points being replaced
    queueSave();
    await flushSave();
    await call("analyse", { id });
    await loadCase(id);
  } catch (e) {
    fail($("#caseerror"), e);
  }
}

// ---------- navigation ----------

async function route() {
  clearTimeout(pollTimer);
  await flushSave();
  const hash = location.hash.slice(1);
  const signedIn = !!store.get();
  $("#logout").hidden = !signedIn;
  $("#main").classList.toggle("desk", signedIn);
  if (!signedIn) {
    cur = listData = null;
    $("#who").textContent = "";
    if (hash.startsWith("kurulum")) {
      const code = decodeURIComponent(hash.split("=")[1] ?? "");
      if (code) $("#s_code").value = code;
      return show("setup");
    }
    return show("login");
  }
  scrollTo(0, 0);
  if (hash.startsWith("d=")) return loadCase(hash.slice(2));
  cur = null;
  show("list");
  await loadList();
}

function goHome() {
  if (location.hash && location.hash !== "#") location.hash = "";
  else route();
}

$("#login").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("#l_error").hidden = true;
  try {
    await auth("password", { email: $("#l_email").value.trim(), password: $("#l_pass").value });
    $("#login").reset();
    goHome();
  } catch (err) {
    fail($("#l_error"), err);
  }
});

$("#setup").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("#s_error").hidden = true;
  const button = $("#setup button");
  const email = $("#s_email").value.trim();
  const password = $("#s_pass").value;
  button.disabled = true;
  try {
    await api("setup", { code: $("#s_code").value, name: $("#s_name").value, email, password });
    await auth("password", { email, password });
    $("#setup").reset();
    goHome();
  } catch (err) {
    fail($("#s_error"), err);
  } finally {
    button.disabled = false;
  }
});

$("#logout").addEventListener("click", async () => {
  await flushSave();
  const s = store.get();
  if (s) fetch(BASE + "/auth/v1/logout?scope=local", { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + s.access } }).catch(() => {});
  store.set(null);
  goHome();
});

$("#letter").addEventListener("input", () => {
  cur.manual = $("#letter").value !== buildLetter();
  drawLetterState();
  queueSave();
});
$("#rebuild").addEventListener("click", () => {
  if (!confirm(t("rebuildConfirm"))) return;
  cur.manual = false;
  changed();
});
$("#sendreply").addEventListener("click", async (e) => {
  const button = e.currentTarget;
  const reply = $("#letter").value.trim();
  $("#caseerror").hidden = true;
  if (!reply) return fail($("#caseerror"), new ApiError("missing_reply")), $("#caseerror").scrollIntoView({ block: "center" });
  if (!confirm(t("sendConfirm"))) return;
  button.disabled = true;
  try {
    await flushSave();
    const { replied_at } = await call("send", { id: cur.c.id, reply });
    Object.assign(cur.c, { status: "answered", replied_at, reply });
    drawCase();
  } catch (err) {
    fail($("#caseerror"), err);
    $("#caseerror").scrollIntoView({ block: "center" });
  } finally {
    button.disabled = false;
  }
});
$("#copyletter").addEventListener("click", (e) => copyText($("#letter").value, e.currentTarget, t("copied")));
$("#copyform").addEventListener("click", (e) => copyText(new URL("../", location.href.split("#")[0]).href, e.currentTarget, t("copied")));
$("#reload").addEventListener("click", loadList);
$("#remove").addEventListener("click", async () => {
  if (!confirm(t("removeConfirm"))) return;
  try {
    clearTimeout(saveTimer);
    saveTimer = null;
    await call("remove", { id: cur.c.id });
    goHome();
  } catch (e) {
    fail($("#caseerror"), e);
  }
});
for (const b of document.querySelectorAll("[data-lang]")) {
  b.addEventListener("click", () => { i18n.set(b.dataset.lang); drawList(); drawCase(); });
}
addEventListener("hashchange", route);
addEventListener("beforeunload", (e) => { if (saveTimer) e.preventDefault(); });
i18n.apply();
route();
