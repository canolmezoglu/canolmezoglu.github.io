import { $, api, copyText, el, fmtDate, makeI18n, show } from "./common.js";

const CONSENT_VERSION = "2026-12-25";
const MB = 1024 * 1024;

const i18n = makeI18n({
  tr: {
    specialty: "Radyasyon Onkolojisi",
    title: "Tedaviniz için görüş isteyin",
    lead: "Raporlarınızı yükleyin ve sorunuzu yazın. Dr. Ölmezoğlu dosyanızı inceleyip size kendisi yanıt verir.",
    step1: "Raporlarınızı yükleyin: patoloji, görüntüleme, epikriz, kan sonuçları.",
    step2: "İzin verirseniz yapay zeka doktor için bir taslak hazırlar. Doktor her maddeyi tek tek onaylar veya reddeder.",
    step3: "Yanıtı size özel bağlantıdan okursunuz.",
    emergency: "Acil bir durum varsa bu formu kullanmayın; 112'yi arayın veya en yakın acil servise gidin.",
    name: "Hastanın adı soyadı",
    contact: "Telefon veya e-posta",
    contactHint: "İsteğe bağlı. Doktor size ulaşmak isterse kullanır.",
    age: "Yaş",
    sex: "Cinsiyet",
    choose: "Seçin",
    female: "Kadın",
    male: "Erkek",
    diagnosis: "Tanı nedir, ne zaman kondu?",
    diagnosisPh: "Örn. sol meme kanseri, Mart 2026, evre 1",
    treatments: "Şimdiye kadar hangi tedaviler yapıldı?",
    treatmentsPh: "Örn. ameliyat, 4 kür kemoterapi, kullandığınız ilaçlar",
    question: "Doktora ne sormak istiyorsunuz?",
    questionPh: "Örn. Işın tedavisi gerekli mi? Tedavi nasıl geçer?",
    files: "Raporlar",
    filesPick: "Dosya seçin veya fotoğraf çekin",
    filesHint: "PDF, fotoğraf veya TXT. En fazla 10 dosya, toplam 20 MB.",
    consentStore: "Sağlık bilgilerimin Dr. Ali Ölmezoğlu tarafından görüş vermek amacıyla incelenmesine ve bunun için Almanya'daki sunucularda saklanmasına açıkça onay veriyorum. Başkası adına yazıyorsam onun iznini aldım. (Gerekli)",
    consentAi: "Bilgilerimin ve dosyalarımın, doktora taslak hazırlaması için ABD merkezli Anthropic şirketinin yapay zekasına (Claude) gönderilmesine de açıkça onay veriyorum. (İsteğe bağlı. İşaretlemezseniz dosyanızı yalnızca doktor inceler.)",
    privacyTitle: "Bilgilerime ne olur?",
    privacy1: "Dosyalarınızı Dr. Ölmezoğlu ve siteyi teknik olarak yöneten aile üyesi görebilir. Kayıtlar Supabase'in Frankfurt'taki sunucularında tutulur, herkese açık değildir.",
    privacy2: "Yapay zekaya izin verirseniz forma yazdığınız ad ve iletişim bilgisi gönderilmez. Ancak raporların üzerinde adınız yazıyorsa o da gitmiş olur; istemiyorsanız önce üzerini kapatın. Anthropic gönderilen verileri normalde 30 gün saklar.",
    privacy3: "Yapay zekanın taslağı size gösterilmez. Size yalnızca doktorun onaylayıp gönderdiği metin ulaşır.",
    privacy4: "Onayınızı istediğiniz an geri alabilirsiniz: size özel bağlantıdaki “Bilgilerimi sil” düğmesi kaydınızı ve dosyalarınızı bu siteden siler.",
    send: "Doktora gönder",
    sending: "Gönderiliyor…",
    uploading: "Dosyalar yükleniyor",
    sentTitle: "Dosyanız doktora ulaştı",
    sentLead: "Yanıt hazır olduğunda aşağıdaki bağlantıda görünecek. Size otomatik bildirim gelmez.",
    linkTitle: "Size özel bağlantı",
    copyLink: "Bağlantıyı kopyala",
    copied: "Kopyalandı",
    openLink: "Bağlantıyı aç",
    linkHint: "Bağlantıyı şimdi kaydedin, örneğin WhatsApp'ta kendinize gönderin. Tekrar gösterilemez. Bağlantıya sahip olan herkes yanıtınızı okuyabilir.",
    waitTitle: "Dosyanız inceleniyor",
    waitLead: "Dr. Ölmezoğlu henüz yanıt göndermedi. Bu sayfaya daha sonra tekrar bakın.",
    draftTitle: "Gönderim tamamlanmamış",
    draftLead: "Dosyalarınız doktora ulaşmadı. Bu kaydı silip formu yeniden doldurun.",
    answerTitle: "Doktorun yanıtı",
    answerLead: "Sayın",
    replyNote: "Bu görüş yalnızca gönderdiğiniz belgelere dayanır. Tedavinizi kendi doktorunuza danışmadan başlatmayın, bırakmayın veya değiştirmeyin.",
    refresh: "Yenile",
    withdraw: "Bilgilerimi sil",
    withdrawConfirm: "Kaydınız, dosyalarınız ve doktorun yanıtı kalıcı olarak silinecek. Devam edilsin mi?",
    deleted: "Bilgileriniz silindi",
    notFound: "Bu bağlantıya ait kayıt bulunamadı",
    newRequest: "Yeni bir görüş isteyin",
    remove: "Kaldır",
    e_missing_name: "Hastanın adını yazın.",
    e_missing_question: "Doktora sormak istediğinizi yazın.",
    e_bad_age: "Yaş 0 ile 120 arasında olmalı.",
    e_consent_required: "Göndermek için ilk onay kutusunu işaretleyin.",
    e_too_many_files: "En fazla 10 dosya ekleyebilirsiniz.",
    e_files_too_big: "Dosyaların toplamı 20 MB'ı geçiyor. Birkaçını kaldırın.",
    e_file_too_big: "Bu dosya 15 MB'tan büyük:",
    e_bad_file_type: "Bu dosya açılamadı. PDF veya JPG olarak kaydedip yeniden ekleyin:",
    e_rate_limited: "Kısa sürede çok fazla istek gönderildi. Bir saat sonra yeniden deneyin.",
    e_upload: "Dosya yüklenemedi. İnternet bağlantınızı kontrol edip yeniden gönderin.",
    e_network: "Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edip yeniden deneyin.",
    e_server: "Bir sorun oluştu. Biraz sonra yeniden deneyin.",
  },
  en: {
    specialty: "Radiation Oncology",
    title: "Ask for an opinion on your treatment",
    lead: "Upload your reports and write your question. Dr. Ölmezoğlu reviews your file and answers you himself.",
    step1: "Upload your reports: pathology, scans, discharge letters, blood results.",
    step2: "If you allow it, AI prepares a draft for the doctor. The doctor approves or rejects every point.",
    step3: "You read the answer at your private link.",
    emergency: "Do not use this form in an emergency. Call your local emergency number (112 in Türkiye and the EU) or go to the nearest emergency department.",
    name: "Patient's full name",
    contact: "Phone or email",
    contactHint: "Optional. Used if the doctor wants to reach you.",
    age: "Age",
    sex: "Sex",
    choose: "Choose",
    female: "Female",
    male: "Male",
    diagnosis: "What is the diagnosis, and when was it made?",
    diagnosisPh: "e.g. left breast cancer, March 2026, stage 1",
    treatments: "What treatment have you had so far?",
    treatmentsPh: "e.g. surgery, 4 cycles of chemotherapy, current medicines",
    question: "What would you like to ask the doctor?",
    questionPh: "e.g. Do I need radiotherapy? How will it go?",
    files: "Reports",
    filesPick: "Choose files or take a photo",
    filesHint: "PDF, photo or TXT. Up to 10 files, 20 MB in total.",
    consentStore: "I explicitly consent to Dr. Ali Ölmezoğlu reviewing my health information to give an opinion, and to it being stored on servers in Germany for this purpose. If I am writing for someone else, I have their permission. (Required)",
    consentAi: "I also explicitly consent to my information and files being sent to the AI (Claude) of Anthropic, a US company, to prepare a draft for the doctor. (Optional. If you leave this unticked, only the doctor reads your file.)",
    privacyTitle: "What happens to my information?",
    privacy1: "Dr. Ölmezoğlu and the family member who runs the site technically can see your files. Records are kept on Supabase servers in Frankfurt and are not public.",
    privacy2: "If you allow AI, the name and contact details you type in the form are not sent. If your name is printed on a report, it is sent with that report, so cover it first if you prefer. Anthropic normally keeps submitted data for 30 days.",
    privacy3: "You are not shown the AI draft. You only receive the text the doctor approved and sent.",
    privacy4: "You can withdraw consent at any time: the “Delete my information” button at your private link deletes your record and files from this site.",
    send: "Send to the doctor",
    sending: "Sending…",
    uploading: "Uploading files",
    sentTitle: "The doctor has your file",
    sentLead: "The answer will appear at the link below when it is ready. You will not get an automatic notification.",
    linkTitle: "Your private link",
    copyLink: "Copy link",
    copied: "Copied",
    openLink: "Open link",
    linkHint: "Save the link now, for example by sending it to yourself. It cannot be shown again. Anyone who has the link can read your answer.",
    waitTitle: "Your file is being reviewed",
    waitLead: "Dr. Ölmezoğlu has not sent an answer yet. Check this page again later.",
    draftTitle: "This request was not completed",
    draftLead: "Your files did not reach the doctor. Delete this record and fill in the form again.",
    answerTitle: "The doctor's answer",
    answerLead: "Dear",
    replyNote: "This opinion is based only on the documents you sent. Do not start, stop or change treatment without talking to your own doctor.",
    refresh: "Refresh",
    withdraw: "Delete my information",
    withdrawConfirm: "Your record, your files and the doctor's answer will be permanently deleted. Continue?",
    deleted: "Your information has been deleted",
    notFound: "No record was found for this link",
    newRequest: "Ask for a new opinion",
    remove: "Remove",
    e_missing_name: "Enter the patient's name.",
    e_missing_question: "Write what you would like to ask the doctor.",
    e_bad_age: "Age must be between 0 and 120.",
    e_consent_required: "Tick the first consent box to send.",
    e_too_many_files: "You can add up to 10 files.",
    e_files_too_big: "The files add up to more than 20 MB. Remove a few.",
    e_file_too_big: "This file is larger than 15 MB:",
    e_bad_file_type: "This file could not be opened. Save it as PDF or JPG and add it again:",
    e_rate_limited: "Too many requests in a short time. Try again in an hour.",
    e_upload: "A file did not upload. Check your connection and send again.",
    e_network: "The server could not be reached. Check your connection and try again.",
    e_server: "Something went wrong. Try again shortly.",
  },
});
const { t } = i18n;

let files = []; // { name, blob }
let current = null; // last status shown

function fail(box, code, extra = "") {
  const known = t("e_" + code) !== "e_" + code;
  box.textContent = t(known ? "e_" + code : "e_server") + (extra ? " " + extra : "");
  box.hidden = false;
  box.scrollIntoView({ block: "center" });
}

/** Photos are shrunk to a readable size; this also strips location data. */
async function prepare(file) {
  const ext = file.name.split(".").pop().toLowerCase();
  if (ext === "pdf" || file.type === "application/pdf") return new Blob([file], { type: "application/pdf" });
  if (ext === "txt" || file.type === "text/plain") {
    return new Blob([await file.text()], { type: "text/plain" });
  }
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  const canvas = el("canvas", { width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale) });
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.88));
  if (!blob) throw new Error("image");
  return blob;
}

async function addFiles(list) {
  const box = $("#error");
  box.hidden = true;
  for (const file of list) {
    if (files.length >= 10) return fail(box, "too_many_files");
    let blob;
    try {
      blob = await prepare(file);
      if (!blob.size) throw new Error("empty");
    } catch {
      fail(box, "bad_file_type", file.name);
      continue;
    }
    if (blob.size > 15 * MB) {
      fail(box, "file_too_big", file.name);
      continue;
    }
    files.push({ name: file.name, blob });
  }
  drawFiles();
}

function drawFiles() {
  $("#filelist").replaceChildren(...files.map((f) =>
    el("li", {},
      el("span", {}, `${f.name} (${(f.blob.size / MB).toFixed(1)} MB)`),
      el("button", {
        type: "button",
        "aria-label": `${t("remove")}: ${f.name}`,
        onclick: () => { files = files.filter((x) => x !== f); drawFiles(); },
      }, t("remove")))));
}

async function send(event) {
  event.preventDefault();
  const box = $("#error");
  box.hidden = true;
  const val = (id) => $("#" + id).value.trim();
  if (!val("name")) return fail(box, "missing_name");
  const ageInput = $("#age");
  const age = val("age") === "" ? null : Number(val("age"));
  if (ageInput.validity.badInput || (age !== null && (!Number.isInteger(age) || age < 0 || age > 120))) return fail(box, "bad_age");
  if (!val("question")) return fail(box, "missing_question");
  if (files.reduce((n, f) => n + f.blob.size, 0) > 20 * MB) return fail(box, "files_too_big");
  if (!$("#consent_store").checked) return fail(box, "consent_required");

  const button = $("#send");
  button.disabled = true;
  button.textContent = t("sending");
  let token = null;
  try {
    const made = await api("create", {
      lang: i18n.lang,
      name: val("name"),
      contact: val("contact"),
      age,
      sex: val("sex"),
      diagnosis: val("diagnosis"),
      treatments: val("treatments"),
      question: val("question"),
      website: $("#website").value,
      consent_store: true,
      consent_ai: $("#consent_ai").checked,
      consent_version: CONSENT_VERSION,
      files: files.map((f) => ({ name: f.name, mime: f.blob.type, size: f.blob.size })),
    });
    token = made.token;
    for (let i = 0; i < files.length; i++) {
      button.textContent = `${t("uploading")} ${i + 1}/${files.length}`;
      const res = await fetch(made.uploads[i], {
        method: "PUT",
        headers: { "Content-Type": files[i].blob.type, "x-upsert": "true" },
        body: files[i].blob,
      }).catch(() => null);
      if (!res?.ok) throw new Error("upload");
    }
    button.textContent = t("sending");
    await api("submit", { token });

    const link = location.origin + location.pathname + "#t=" + token;
    $("#link").textContent = link;
    $("#openlink").href = link;
    $("#form").reset();
    files = [];
    drawFiles();
    show("sent");
    scrollTo(0, 0);
  } catch (e) {
    // Do not leave a half-sent record behind.
    if (token) api("withdraw", { token }).catch(() => {});
    fail(box, e.message);
  } finally {
    button.disabled = false;
    button.textContent = t("send");
  }
}

const linkToken = () => new URLSearchParams(location.hash.slice(1)).get("t");

function drawStatus() {
  if (!current) return;
  const answered = current.status === "answered";
  const kind = answered ? "answer" : current.status === "draft" ? "draft" : "wait";
  $("#statustitle").textContent = t(kind + "Title");
  $("#statuslead").textContent = answered ? `${t("answerLead")} ${current.name},` : t(kind + "Lead");
  $("#replypanel").hidden = $("#replynote").hidden = !answered;
  $("#reply").textContent = current.reply ?? "";
  $("#replydate").textContent = answered
    ? `Uzm. Dr. Ali Ölmezoğlu, ${fmtDate(current.replied_at, i18n.lang)}` : "";
  show("status");
}

function gone(key) {
  current = null;
  $("#gonetitle").dataset.t = key;
  $("#gonetitle").textContent = t(key);
  show("gone");
}

async function route() {
  const token = linkToken();
  if (!token) return show("form");
  $("#statuserror").hidden = true;
  try {
    const first = !current;
    current = await api("status", { token });
    if (first) i18n.set(current.lang);
    drawStatus();
  } catch (e) {
    if (e.message === "not_found") return gone("notFound");
    show("status");
    fail($("#statuserror"), e.message);
  }
}

$("#form").addEventListener("submit", send);
$("#files").addEventListener("change", async (e) => {
  const chosen = [...e.target.files];
  e.target.value = "";
  await addFiles(chosen);
});
const drop = $("#drop");
drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
drop.addEventListener("dragleave", () => drop.classList.remove("over"));
drop.addEventListener("drop", (e) => {
  e.preventDefault();
  drop.classList.remove("over");
  addFiles([...e.dataTransfer.files]);
});
$("#copylink").addEventListener("click", (e) => copyText($("#link").textContent, e.currentTarget, t("copied")));
$("#refresh").addEventListener("click", route);
$("#again").addEventListener("click", (e) => {
  e.preventDefault();
  location.hash = "";
});
$("#withdraw").addEventListener("click", async () => {
  if (!confirm(t("withdrawConfirm"))) return;
  try {
    await api("withdraw", { token: linkToken() });
    gone("deleted");
  } catch (e) {
    fail($("#statuserror"), e.message);
  }
});
for (const b of document.querySelectorAll("[data-lang]")) {
  b.addEventListener("click", () => { i18n.set(b.dataset.lang); drawFiles(); drawStatus(); });
}
addEventListener("hashchange", () => { current = null; route(); });
i18n.apply();
route();
