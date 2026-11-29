const ARSIP_STORAGE_KEY = "arsip_pk_kemhan_v3";
const DB_PEJABAT_STORAGE_KEY = "db_pejabat_pk_kemhan_v2";
const USERS_STORAGE_KEY = "users_pk_kemhan_v1";
const SESSION_STORAGE_KEY = "session_pk_kemhan_v1";
const GAS_URL_STORAGE_KEY = "arsip_pk_gas_url_v1";
const DEFAULT_GAS_URL = "https://script.google.com/macros/s/AKfycbwPVMz7Mh4Nrt3iIipAtO1Z-Fjj-94SS9ry9-Mk8fEXyhQVsb0tAFNk-vg4-5V_CYS3/exec";
const MASKED_PASS_PLACEHOLDER = "••••••••••••";

// ==========================================
// DATA AWAL ESELON I -> II -> III -> IV (+ STAF)
// ==========================================
const DEFAULT_DB_PEJABAT = {
  eselon1List: [
    {
      id: "E1-SETJEN",
      namaUnit: "Sekretariat Jenderal Kemhan RI",
      jabatanPimpinan: "Sekretaris Jenderal Kemhan",
      namaPejabat: "",
      pangkatNrpNip: "",
      atasanJabatan: "Menteri Pertahanan Republik Indonesia",
      atasanNama: "",
      atasanPangkat: "",
      stafList: [],
      eselon2List: [
        {
          id: "E2-INFOHAN",
          namaUnit: "Biro Infohan Setjen Kemhan",
          jabatanPimpinan: "Kepala Biro Informasi Pertahanan Setjen Kemhan",
          namaPejabat: "",
          pangkatNrpNip: "",
          stafList: [],
          bagianList: [
            {
              id: "BAG-HUBMITRA",
              namaBagian: "Bagian Hubungan Kemitraan Biro Infohan Setjen Kemhan",
              jabatanKabag: "Kepala Bagian Hubungan Kemitraan Biro Infohan Setjen Kemhan",
              namaKabag: "",
              pangkatKabag: "",
              stafList: [],
              subbagList: [
                {
                  id: "SUB-HUBMITRA-1",
                  namaSubbag: "Subbagian Hubungan Lembaga Pemerintah",
                  jabatanKasubbag: "Kasubbag Hubungan Lembaga Pemerintah Bag. Hubmitra Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                },
                {
                  id: "SUB-HUBMITRA-2",
                  namaSubbag: "Subbagian Hubungan Lembaga Non Pemerintah",
                  jabatanKasubbag: "Kasubbag Hubungan Lembaga Non Pemerintah Bag. Hubmitra Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                },
                {
                  id: "SUB-HUBMITRA-3",
                  namaSubbag: "Subbagian Tata Usaha Biro",
                  jabatanKasubbag: "Kasubbag Tata Usaha Biro Bag. Hubmitra Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                }
              ]
            },
            {
              id: "BAG-PEMBERITAAN",
              namaBagian: "Bagian Hubungan Pemberitaan Biro Infohan Setjen Kemhan",
              jabatanKabag: "Kepala Bagian Pemberitaan Biro Infohan Setjen Kemhan",
              namaKabag: "",
              pangkatKabag: "",
              stafList: [],
              subbagList: [
                {
                  id: "SUB-PEMBERITAAN-1",
                  namaSubbag: "Subbagian Produksi dan Dokumentasi",
                  jabatanKasubbag: "Kasubbag Produksi dan Dokumentasi Bag. Pemberitaan Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                },
                {
                  id: "SUB-PEMBERITAAN-2",
                  namaSubbag: "Subbagian Peliputan dan Publikasi",
                  jabatanKasubbag: "Kasubbag Peliputan dan Publikasi Bag. Pemberitaan Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                },
                {
                  id: "SUB-PEMBERITAAN-3",
                  namaSubbag: "Subbagian Hubungan Media Massa",
                  jabatanKasubbag: "Kasubbag Hubungan Media Massa Bag. Pemberitaan Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                }
              ]
            },
            {
              id: "BAG-OPINI",
              namaBagian: "Bagian Hubungan Opini Biro Infohan Setjen Kemhan",
              jabatanKabag: "Kepala Bagian Opini Biro Infohan Setjen Kemhan",
              namaKabag: "",
              pangkatKabag: "",
              stafList: [],
              subbagList: [
                {
                  id: "SUB-OPINI-1",
                  namaSubbag: "Subbagian Penyiapan Opini",
                  jabatanKasubbag: "Kasubbag Penyiapan Opini Bag. Opini Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                },
                {
                  id: "SUB-OPINI-2",
                  namaSubbag: "Subbagian Pembentukan Opini",
                  jabatanKasubbag: "Kasubbag Pembentukan Opini Bag. Opini Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                },
                {
                  id: "SUB-OPINI-3",
                  namaSubbag: "Subbagian Opini Media Internet",
                  jabatanKasubbag: "Kasubbag Opini Media Internet Bag. Opini Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                }
              ]
            },
            {
              id: "BAG-INFOPUBLIKTAKA",
              namaBagian: "Bagian Informasi Publik dan Perpustakaan Biro Infohan Setjen Kemhan",
              jabatanKabag: "Kepala Bagian Informasi Publik dan Perpustakaan Biro Infohan Setjen Kemhan",
              namaKabag: "",
              pangkatKabag: "",
              stafList: [],
              subbagList: [
                {
                  id: "SUB-INFOPUBLIKTAKA-1",
                  namaSubbag: "Subbagian Pelayanan Informasi Publik",
                  jabatanKasubbag: "Kasubbag Pelayanan Informasi Publik Bag. Infopubliktaka Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                },
                {
                  id: "SUB-INFOPUBLIKTAKA-2",
                  namaSubbag: "Subbagian Penerbitan dan Promosi",
                  jabatanKasubbag: "Kasubbag Penerbitan dan Promosi Bag. Infopubliktaka Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                },
                {
                  id: "SUB-INFOPUBLIKTAKA-3",
                  namaSubbag: "Subbagian Perpustakaan",
                  jabatanKasubbag: "Kasubbag Perpustakaan Bag. Infopubliktaka Biro Infohan Setjen Kemhan",
                  namaPejabat: "",
                  pangkatNrpNip: "",
                  stafList: []
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

const DEFAULT_USERS = [
  {
    id: "USR-ADMIN",
    username: "admin",
    password: "adminkemhan",
    namaTampilan: "Super Admin",
    email: "budiman.putra@kemhan.go.id",
    role: "admin",
    eselon2Id: ""
  },
  {
    id: "USR-INFOHAN",
    username: "roinfohan",
    password: "infohan123",
    namaTampilan: "Admin Biro Infohan",
    email: "",
    role: "admin",
    eselon2Id: "E2-INFOHAN"
  }
];

function getGasUrl() {
  return localStorage.getItem(GAS_URL_STORAGE_KEY) || DEFAULT_GAS_URL;
}

function normalizeRoleValue(rawRole) {
  const val = String(rawRole || "").trim().toLowerCase();
  return (val === "admin" || val === "administrator") ? "admin" : "satker";
}

function isProtectedAdminAccount(targetUser) {
  const targetUname = String(targetUser?.username || "").trim().toLowerCase();
  const targetId = String(targetUser?.id || "").trim().toUpperCase();
  return targetUname === "admin" || targetId === "USR-ADMIN";
}

function normalizeUsers(rawUsers) {
  const cleanedList = (!Array.isArray(rawUsers) || !rawUsers.length)
    ? structuredClone(DEFAULT_USERS)
    : rawUsers.map(u => ({
        id: u?.id || ("USR-" + Date.now()),
        username: String(u?.username || "").trim(),
        password: String(u?.password || ""),
        namaTampilan: String(u?.namaTampilan || "").trim(),
        email: String(u?.email || "").trim(),
        role: isProtectedAdminAccount(u) ? "admin" : normalizeRoleValue(u?.role),
        eselon2Id: String(u?.eselon2Id || "").trim()
      }));

  const hasAdmin = cleanedList.some(u => u && String(u.username || "").trim().toLowerCase() === "admin");
  return hasAdmin ? cleanedList : [structuredClone(DEFAULT_USERS[0]), ...cleanedList];
}

function canViewPasswordForRow(targetUser) {
  if (normalizeRoleValue(currentUser?.role) !== "admin") {
    return false;
  }

  const viewerUname = String(currentUser?.username || "").trim().toLowerCase();
  if (viewerUname === "admin") {
    return true;
  }

  return !isProtectedAdminAccount(targetUser);
}

function normalizePejabatDb(rawDb) {
  const base = rawDb && Array.isArray(rawDb.eselon1List) ? rawDb : structuredClone(DEFAULT_DB_PEJABAT);
  base.eselon1List.forEach(e1 => {
    e1.stafList = Array.isArray(e1.stafList) ? e1.stafList : [];
    e1.eselon2List = Array.isArray(e1.eselon2List) ? e1.eselon2List : [];
    e1.eselon2List.forEach(e2 => {
      e2.stafList = Array.isArray(e2.stafList) ? e2.stafList : [];
      e2.bagianList = Array.isArray(e2.bagianList) ? e2.bagianList : [];
      e2.bagianList.forEach(bag => {
        bag.stafList = Array.isArray(bag.stafList) ? bag.stafList : [];
        bag.subbagList = Array.isArray(bag.subbagList) ? bag.subbagList : [];
        bag.subbagList.forEach(sub => {
          sub.stafList = Array.isArray(sub.stafList) ? sub.stafList : [];
        });
      });
    });
  });
  return base;
}

let dbPejabat = normalizePejabatDb(JSON.parse(localStorage.getItem(DB_PEJABAT_STORAGE_KEY) || "null"));
let usersList = normalizeUsers(JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "null"));
let arsipList = JSON.parse(localStorage.getItem(ARSIP_STORAGE_KEY) || "[]");
let currentUser = JSON.parse(sessionStorage.getItem(SESSION_STORAGE_KEY) || "null");
let currentActiveDoc = null;
let activeE1Index = 0;
let activeE2Index = 0;
let masterSubTab = "struktur"; // "struktur" | "nominatif"

// Elemen DOM
const loginSection = document.getElementById("loginSection");
const appShell = document.getElementById("appShell");
const formSection = document.getElementById("formSection");
const coverSection = document.getElementById("coverSection");
const hasilSection = document.getElementById("hasilSection");
const masterSection = document.getElementById("masterSection");
const arsipSection = document.getElementById("arsipSection");
const usersSection = document.getElementById("usersSection");
const sasaranContainer = document.getElementById("sasaranContainer");
const kegiatanAnggaranBody = document.getElementById("kegiatanAnggaranBody");
const dokumenPK = document.getElementById("dokumenPK");

function escAttr(str) {
  return String(str || "").replace(/"/g, "&quot;");
}

function formatRp(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function formatRpDash(angka) {
  return "Rp. " + Number(angka || 0).toLocaleString("id-ID") + ",-";
}

function formatPersenTeks(val) {
  const txt = String(val || "").trim();
  if (!txt) return "";
  return txt.endsWith("%") ? txt : `${txt}%`;
}

function formatTargetBersih(val) {
  const raw = String(val || "").trim();
  if (!raw || raw === "-") return "";
  return raw.replace(/^target\s*:\s*/i, "").trim();
}

function formatNomorOutput(totalCount, idx) {
  return totalCount <= 1 ? "-" : `${idx + 1}.`;
}

function findEselon2Location(e2Id) {
  for (const e1 of dbPejabat.eselon1List || []) {
    const e2 = (e1.eselon2List || []).find(x => x.id === e2Id);
    if (e2) return { e1, e2 };
  }
  return null;
}

function ensureValidActiveE1Index() {
  const list = dbPejabat.eselon1List || [];
  if (!list.length) {
    activeE1Index = 0;
    activeE2Index = 0;
    return -1;
  }
  const isAdmin = normalizeRoleValue(currentUser?.role) === "admin";
  if (!isAdmin && currentUser?.eselon2Id) {
    const foundIdx = list.findIndex(e1 => (e1.eselon2List || []).some(e2 => e2.id === currentUser.eselon2Id));
    if (foundIdx >= 0) {
      activeE1Index = foundIdx;
      const e2List = list[foundIdx].eselon2List || [];
      const e2Idx = e2List.findIndex(e2 => e2.id === currentUser.eselon2Id);
      activeE2Index = e2Idx >= 0 ? e2Idx : 0;
      return foundIdx;
    }
  }
  if (activeE1Index < 0 || activeE1Index >= list.length) {
    activeE1Index = 0;
  }
  const e2List = list[activeE1Index]?.eselon2List || [];
  if (activeE2Index < 0 || activeE2Index >= e2List.length) {
    activeE2Index = 0;
  }
  return activeE1Index;
}

function getActiveEselon1Object() {
  const e1Idx = ensureValidActiveE1Index();
  if (e1Idx < 0) return null;
  return dbPejabat.eselon1List[e1Idx] || null;
}

function getActiveEselon2Object() {
  const e1 = getActiveEselon1Object();
  const e2List = e1?.eselon2List || [];
  if (!e2List.length) return null;
  const idx = Math.max(0, Math.min(e2List.length - 1, activeE2Index));
  return e2List[idx] || e2List[0];
}

function getNominatifTitleText() {
  const activeE2 = getActiveEselon2Object();
  const unitName = String(activeE2?.namaUnit || "").trim() || "Biro Infohan Setjen Kemhan";
  return `Daftar Nominatif ${unitName}`;
}

// ==========================================
// OTENTIKASI, LUPA PASSWORD & HAK AKSES
// ==========================================
document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const uname = document.getElementById("loginUsername").value.trim().toLowerCase();
  const pass = document.getElementById("loginPassword").value;
  const errEl = document.getElementById("loginError");

  const found = usersList.find(u => u.username.trim().toLowerCase() === uname && u.password === pass);
  if (!found) {
    errEl.textContent = "Username atau password tidak sesuai.";
    errEl.style.color = "";
    errEl.classList.remove("hidden");
    return;
  }

  errEl.style.color = "";
  errEl.classList.add("hidden");
  currentUser = { ...found, role: normalizeRoleValue(found.role) };
  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
  initAppAfterLogin();
});

const resetPasswordBox = document.getElementById("resetPasswordBox");
const resetFeedback = document.getElementById("resetFeedback");

function showResetFeedback(message, isError = true) {
  resetFeedback.textContent = message;
  resetFeedback.classList.remove("hidden", "error", "success");
  resetFeedback.classList.add(isError ? "error" : "success");
}

function kembaliKeHalamanLogin(usernameTerisi = "", pesanSukses = "") {
  resetPasswordBox.classList.add("hidden");
  resetFeedback.classList.add("hidden");
  document.getElementById("resetRecoveryCode").value = "";
  document.getElementById("resetNewPassword").value = "";

  appShell.classList.add("hidden");
  loginSection.classList.remove("hidden");

  if (usernameTerisi) {
    document.getElementById("loginUsername").value = usernameTerisi;
  }
  document.getElementById("loginPassword").value = "";

  const errEl = document.getElementById("loginError");
  if (pesanSukses) {
    errEl.textContent = pesanSukses;
    errEl.style.color = "#15803d";
    errEl.classList.remove("hidden");
  } else {
    errEl.style.color = "";
    errEl.classList.add("hidden");
  }
}

document.getElementById("btnBukaLupaPassword").addEventListener("click", () => {
  const currentLoginUname = document.getElementById("loginUsername").value.trim();
  if (currentLoginUname) {
    document.getElementById("resetUsername").value = currentLoginUname;
  }
  resetFeedback.classList.add("hidden");
  resetPasswordBox.classList.remove("hidden");
});

document.getElementById("btnBatalResetPassword").addEventListener("click", () => {
  kembaliKeHalamanLogin(document.getElementById("resetUsername").value.trim());
});

document.getElementById("btnKirimKodeEmail").addEventListener("click", async () => {
  const unameInput = document.getElementById("resetUsername").value.trim().toLowerCase();
  if (!unameInput) {
    showResetFeedback("Masukkan username akun terlebih dahulu sebelum mengirim kode.", true);
    return;
  }

  const gasUrl = getGasUrl();
  if (!gasUrl) {
    showResetFeedback("URL Google Apps Script belum dikonfigurasi.", true);
    return;
  }

  const btnKirim = document.getElementById("btnKirimKodeEmail");
  btnKirim.disabled = true;
  btnKirim.textContent = "Mengirim...";

  try {
    const res = await fetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "sendResetOtp",
        payload: { username: unameInput }
      })
    });
    const json = await res.json();
    if (json.status !== "ok") {
      showResetFeedback(json.message || "Username tidak terdaftar.", true);
      return;
    }

    if (!json.maskedEmail) {
      showResetFeedback("Username tidak terdaftar.", true);
      return;
    }

    showResetFeedback(
      `Kode OTP dikirim ke email : ${json.maskedEmail}. Masukkan kode OTP dan password baru di bawah ini.`,
      false
    );
    document.getElementById("resetRecoveryCode").focus();
  } catch (err) {
    showResetFeedback("Gagal menghubungi server email: " + err.message, true);
  } finally {
    btnKirim.disabled = false;
    btnKirim.textContent = "Kirim Kode";
  }
});

document.getElementById("btnSubmitResetPassword").addEventListener("click", async () => {
  const unameInput = document.getElementById("resetUsername").value.trim().toLowerCase();
  const codeInput = document.getElementById("resetRecoveryCode").value.trim();
  const newPass = document.getElementById("resetNewPassword").value.trim();

  if (!unameInput || !codeInput || !newPass) {
    showResetFeedback("Lengkapi username, kode OTP dari email, dan password baru.", true);
    return;
  }

  if (newPass.length < 6) {
    showResetFeedback("Password baru minimal 6 karakter.", true);
    return;
  }

  const gasUrl = getGasUrl();
  if (!gasUrl) {
    showResetFeedback("URL Google Apps Script belum dikonfigurasi.", true);
    return;
  }

  try {
    const res = await fetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "verifyOtpAndResetPassword",
        payload: {
          username: unameInput,
          otpCode: codeInput,
          newPassword: newPass
        }
      })
    });
    const json = await res.json();
    if (json.status !== "ok") {
      showResetFeedback(json.message || "Verifikasi kode OTP gagal.", true);
      return;
    }

    if (Array.isArray(json.users) && json.users.length) {
      usersList = normalizeUsers(json.users);
    } else {
      const targetUser = usersList.find(u => String(u.username || "").trim().toLowerCase() === unameInput);
      if (targetUser) targetUser.password = newPass;
      usersList = normalizeUsers(usersList);
    }
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(usersList));

    kembaliKeHalamanLogin(
      unameInput,
      `Password untuk "${unameInput}" berhasil diperbarui. Silakan login dengan password baru.`
    );
  } catch (err) {
    showResetFeedback("Gagal memproses reset password: " + err.message, true);
  }
});

document.getElementById("btnLogout").addEventListener("click", () => {
  currentUser = null;
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
  appShell.classList.add("hidden");
  loginSection.classList.remove("hidden");
  document.getElementById("loginPassword").value = "";
});

function initAppAfterLogin() {
  if (!currentUser) return;

  const latestUser = usersList.find(
    u => String(u.username || "").trim().toLowerCase() === String(currentUser.username || "").trim().toLowerCase()
  );
  if (latestUser) {
    currentUser = { ...latestUser, role: normalizeRoleValue(latestUser.role) };
  } else {
    currentUser = { ...currentUser, role: normalizeRoleValue(currentUser.role) };
  }
  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));

  loginSection.classList.add("hidden");
  appShell.classList.remove("hidden");

  const isAdmin = normalizeRoleValue(currentUser.role) === "admin";
  const loc = !isAdmin ? findEselon2Location(currentUser.eselon2Id) : null;
  const unitLabel = isAdmin ? "Semua Unit Kerja Kemhan" : (loc?.e2?.namaUnit || "Unit Kerja Terdaftar");

  document.getElementById("userBadgeInfo").textContent =
    `${currentUser.namaTampilan} (${isAdmin ? "Administrator" : "Admin Satker"}) • ${unitLabel}`;

  document.getElementById("btnKeUsers").classList.toggle("hidden", !isAdmin);
  document.getElementById("btnTambahEselon1").classList.toggle("hidden", !isAdmin);
  document.getElementById("btnResetMaster").classList.toggle("hidden", !isAdmin);
  document.getElementById("gasConfigBar").classList.toggle("hidden", !isAdmin);

  document.getElementById("masterRoleNote").textContent = isAdmin
    ? "Hak Akses Administrator: Eselon II baru atau terpilih selalu berada di paling atas saat penginputan, serta menyelaraskan Daftar Nominatif dan Data Jabatan."
    : `Hak Akses Admin Satker: Mengelola struktur Eselon III, Eselon IV, dan Staf pada ${unitLabel}.`;

  document.getElementById("arsipRoleNote").textContent = isAdmin
    ? "Menampilkan seluruh arsip Perjanjian Kinerja Kementerian Pertahanan."
    : `Menampilkan arsip Perjanjian Kinerja khusus ${unitLabel}.`;

  const optE1 = selectLevel.querySelector('option[value="eselon1"]');
  if (optE1) optE1.disabled = !isAdmin;
  if (!isAdmin && selectLevel.value === "eselon1") {
    selectLevel.value = "subbag";
  }

  ensureValidActiveE1Index();
  refreshUnitDropdowns();
  syncCoverFromForm();
  updateArsipCounter();
  showView("form");
}

function showView(view) {
  [formSection, coverSection, hasilSection, masterSection, arsipSection, usersSection].forEach(el => el.classList.add("hidden"));
  if (view === "form") formSection.classList.remove("hidden");
  if (view === "cover") {
    syncCoverFromForm();
    coverSection.classList.remove("hidden");
  }
  if (view === "hasil") hasilSection.classList.remove("hidden");
  if (view === "master") {
    ensureValidActiveE1Index();
    renderMasterTree();
    renderRekapPejabatTable();
    renderDaftarNominatifTable();
    masterSection.classList.remove("hidden");
  }
  if (view === "arsip") {
    renderArsipTable();
    arsipSection.classList.remove("hidden");
  }
  if (view === "users" && normalizeRoleValue(currentUser?.role) === "admin") {
    renderUsersTable();
    usersSection.classList.remove("hidden");
  }
}

function getVisibleArsip() {
  if (!currentUser) return [];
  if (normalizeRoleValue(currentUser.role) === "admin") return arsipList;
  return arsipList.filter(doc => doc.eselon2Id === currentUser.eselon2Id);
}

function updateArsipCounter() {
  document.getElementById("arsipCount").textContent = getVisibleArsip().length;
}

// ==========================================
// COVER PK TERPISAH & CETAK SENDIRI
// ==========================================
function updateCoverPreview() {
  const jenjang = document.getElementById("coverJenjangTeks").value.trim().toUpperCase() || "PEJABAT ESELON II, III DAN IV";
  const unit = document.getElementById("coverUnitTeks").value.trim().toUpperCase() || "BIRO INFOHAN SETJEN KEMHAN";
  const tahun = document.getElementById("coverTahunTeks").value.trim() || "2027";
  const tanggal = document.getElementById("coverTanggalTeks").value.trim() || "Jakarta, Januari 2027";

  document.getElementById("coverDisplayJenjang").textContent = jenjang;
  document.getElementById("coverDisplayUnit").textContent = unit;
  document.getElementById("coverDisplayTahun").textContent = `TAHUN ${tahun}`;
  document.getElementById("coverDisplayTanggal").textContent = tanggal;
}

function syncCoverFromForm() {
  const unitDipilih = (selectEselon2?.options?.[selectEselon2.selectedIndex]?.text || "Biro Infohan Setjen Kemhan").toUpperCase();
  const tahunDipilih = document.getElementById("tahunAnggaran")?.value.trim() || "2027";
  const tanggalDipilih = document.getElementById("tempatTanggal")?.value.trim() || "Jakarta, Januari 2027";

  document.getElementById("coverUnitTeks").value = unitDipilih;
  document.getElementById("coverTahunTeks").value = tahunDipilih;
  document.getElementById("coverTanggalTeks").value = tanggalDipilih;
  updateCoverPreview();
}

["coverJenjangTeks", "coverUnitTeks", "coverTahunTeks", "coverTanggalTeks"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", updateCoverPreview);
});

document.getElementById("btnKeCover").addEventListener("click", () => showView("cover"));
document.getElementById("btnSinkronCoverForm").addEventListener("click", syncCoverFromForm);

document.getElementById("btnCetakCoverSaja").addEventListener("click", () => {
  document.body.classList.add("printing-cover-only");
  window.print();
  setTimeout(() => {
    document.body.classList.remove("printing-cover-only");
  }, 500);
});

// ==========================================
// DROPDOWN & OTOMASI PEJABAT DI FORM INPUT
// ==========================================
const selectLevel = document.getElementById("selectLevel");
const selectEselon1 = document.getElementById("selectEselon1");
const selectEselon2 = document.getElementById("selectEselon2");
const selectBagian = document.getElementById("selectBagian");
const selectSubbag = document.getElementById("selectSubbag");
const wrapSelectEselon2 = document.getElementById("wrapSelectEselon2");
const wrapSelectBagian = document.getElementById("wrapSelectBagian");
const wrapSelectSubbag = document.getElementById("wrapSelectSubbag");

function refreshUnitDropdowns() {
  const isAdmin = normalizeRoleValue(currentUser?.role) === "admin";
  const level = selectLevel.value;

  wrapSelectEselon2.classList.toggle("hidden", level === "eselon1");
  wrapSelectBagian.classList.toggle("hidden", level === "eselon1" || level === "eselon2");
  wrapSelectSubbag.classList.toggle("hidden", level !== "subbag");

  let e1Options = dbPejabat.eselon1List || [];
  if (!isAdmin && currentUser?.eselon2Id) {
    const loc = findEselon2Location(currentUser.eselon2Id);
    if (loc) e1Options = [loc.e1];
  }

  const prevE1 = selectEselon1.value;
  selectEselon1.innerHTML = e1Options.map(e1 => `<option value="${e1.id}">${e1.namaUnit}</option>`).join("");
  if (prevE1 && e1Options.some(x => x.id === prevE1)) {
    selectEselon1.value = prevE1;
  }
  selectEselon1.disabled = !isAdmin;

  refreshEselon2Dropdown();
}

function refreshEselon2Dropdown() {
  const isAdmin = normalizeRoleValue(currentUser?.role) === "admin";
  const e1 = (dbPejabat.eselon1List || []).find(x => x.id === selectEselon1.value) || (dbPejabat.eselon1List || [])[0];
  let e2Options = e1?.eselon2List || [];

  if (!isAdmin && currentUser?.eselon2Id) {
    e2Options = e2Options.filter(x => x.id === currentUser.eselon2Id);
  }

  const prevE2 = selectEselon2.value;
  selectEselon2.innerHTML = e2Options.map(e2 => `<option value="${e2.id}">${e2.namaUnit}</option>`).join("");
  if (prevE2 && e2Options.some(x => x.id === prevE2)) {
    selectEselon2.value = prevE2;
  }
  selectEselon2.disabled = !isAdmin;

  refreshBagianDropdown();
}

function refreshBagianDropdown() {
  const e1 = (dbPejabat.eselon1List || []).find(x => x.id === selectEselon1.value) || (dbPejabat.eselon1List || [])[0];
  const e2 = (e1?.eselon2List || []).find(x => x.id === selectEselon2.value) || (e1?.eselon2List || [])[0];
  const bagList = e2?.bagianList || [];

  const prevBag = selectBagian.value;
  selectBagian.innerHTML = bagList.map(b => `<option value="${b.id}">${b.namaBagian}</option>`).join("");
  if (prevBag && bagList.some(b => b.id === prevBag)) {
    selectBagian.value = prevBag;
  }

  refreshSubbagDropdown();
}

function refreshSubbagDropdown() {
  const e1 = (dbPejabat.eselon1List || []).find(x => x.id === selectEselon1.value) || (dbPejabat.eselon1List || [])[0];
  const e2 = (e1?.eselon2List || []).find(x => x.id === selectEselon2.value) || (e1?.eselon2List || [])[0];
  const bag = (e2?.bagianList || []).find(b => b.id === selectBagian.value) || (e2?.bagianList || [])[0];
  const subList = bag?.subbagList || [];

  const prevSub = selectSubbag.value;
  selectSubbag.innerHTML = subList.map(s => `<option value="${s.id}">${s.namaSubbag}</option>`).join("");
  if (prevSub && subList.some(s => s.id === prevSub)) {
    selectSubbag.value = prevSub;
  }

  applyHierarchyToPejabatFields();
}

function applyHierarchyToPejabatFields() {
  const level = selectLevel.value;
  const e1 = (dbPejabat.eselon1List || []).find(x => x.id === selectEselon1.value) || (dbPejabat.eselon1List || [])[0];
  const e2 = (e1?.eselon2List || []).find(x => x.id === selectEselon2.value) || (e1?.eselon2List || [])[0];
  const bag = (e2?.bagianList || []).find(b => b.id === selectBagian.value) || (e2?.bagianList || [])[0];
  const sub = (bag?.subbagList || []).find(s => s.id === selectSubbag.value) || (bag?.subbagList || [])[0];

  if (level === "eselon1" && e1) {
    document.getElementById("p1Nama").value = e1.namaPejabat || "";
    document.getElementById("p1Jabatan").value = e1.jabatanPimpinan || "";
    document.getElementById("p1JabatanSingkat").value = e1.jabatanPimpinan || "";
    document.getElementById("p1Pangkat").value = e1.pangkatNrpNip || "";

    document.getElementById("p2Nama").value = e1.atasanNama || "";
    document.getElementById("p2Jabatan").value = e1.atasanJabatan || "Menteri Pertahanan Republik Indonesia";
    document.getElementById("p2JabatanSingkat").value = e1.atasanJabatan || "Menteri Pertahanan Republik Indonesia";
    document.getElementById("p2Pangkat").value = e1.atasanPangkat || "";
  } else if (level === "eselon2" && e2 && e1) {
    document.getElementById("p1Nama").value = e2.namaPejabat || "";
    document.getElementById("p1Jabatan").value = e2.jabatanPimpinan || "";
    document.getElementById("p1JabatanSingkat").value = e2.namaUnit || "Kepala Biro Informasi Pertahanan";
    document.getElementById("p1Pangkat").value = e2.pangkatNrpNip || "";

    document.getElementById("p2Nama").value = e1.namaPejabat || "";
    document.getElementById("p2Jabatan").value = e1.jabatanPimpinan || "";
    document.getElementById("p2JabatanSingkat").value = e1.jabatanPimpinan || "";
    document.getElementById("p2Pangkat").value = e1.pangkatNrpNip || "";
  } else if (level === "bagian" && bag && e2) {
    document.getElementById("p1Nama").value = bag.namaKabag || "";
    document.getElementById("p1Jabatan").value = bag.jabatanKabag || "";
    document.getElementById("p1JabatanSingkat").value = bag.jabatanKabag || "Kepala Bagian";
    document.getElementById("p1Pangkat").value = bag.pangkatKabag || "";

    document.getElementById("p2Nama").value = e2.namaPejabat || "";
    document.getElementById("p2Jabatan").value = e2.jabatanPimpinan || "";
    document.getElementById("p2JabatanSingkat").value = e2.namaUnit || "Kepala Biro Informasi Pertahanan";
    document.getElementById("p2Pangkat").value = e2.pangkatNrpNip || "";
  } else if (sub && bag) {
    document.getElementById("p1Nama").value = sub.namaPejabat || "";
    document.getElementById("p1Jabatan").value = sub.jabatanKasubbag || `Kepala ${sub.namaSubbag}`;
    document.getElementById("p1JabatanSingkat").value = sub.namaSubbag ? `Kepala ${sub.namaSubbag}` : "";
    document.getElementById("p1Pangkat").value = sub.pangkatNrpNip || "";

    document.getElementById("p2Nama").value = bag.namaKabag || "";
    document.getElementById("p2Jabatan").value = bag.jabatanKabag || "";
    document.getElementById("p2JabatanSingkat").value = bag.jabatanKabag || "Kepala Bagian";
    document.getElementById("p2Pangkat").value = bag.pangkatKabag || "";
  }
}

selectLevel.addEventListener("change", refreshUnitDropdowns);
selectEselon1.addEventListener("change", refreshEselon2Dropdown);
selectEselon2.addEventListener("change", refreshBagianDropdown);
selectBagian.addEventListener("change", refreshSubbagDropdown);
selectSubbag.addEventListener("change", applyHierarchyToPejabatFields);

// ==========================================
// HIRARKI PENGINPUTAN:
// NAMA KEGIATAN -> SASARAN KEGIATAN -> INDIKATOR KINERJA -> OUTPUT INDIKATOR KINERJA
// ==========================================
function createOutputRow(outObj = {
  uraian: "",
  targetJumlah: "",
  targetPersen: "100%",
  satuanVolume: "Laporan",
  anggaran: ""
}) {
  const row = document.createElement("div");
  row.className = "output-item-card";
  row.style.cssText = "margin-top:8px;padding:10px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;";
  row.innerHTML = `
    <div class="section-head" style="margin-bottom:6px;">
      <strong style="font-size:11.5px;color:#0f172a;">Output Indikator Kinerja <span class="out-num"></span> (Lampiran I Kegiatan &amp; Lampiran II Output)</strong>
      <button type="button" class="btn btn-outline btn-sm btn-del-out">×</button>
    </div>
    <div class="grid-4" style="margin-bottom:0;">
      <div style="grid-column: span 2;">
        <label style="margin-top:0;">Uraian Output Indikator Kinerja</label>
        <input type="text" class="o-uraian" placeholder="Contoh: Kolaborasi dan Kemitraan Kementerian dan Lembaga" value="${escAttr(outObj.uraian || "")}" />
      </div>
      <div>
        <label style="margin-top:0;">Target Jumlah</label>
        <input type="text" class="o-jumlah" placeholder="Contoh: 12" value="${escAttr(formatTargetBersih(outObj.targetJumlah || ""))}" />
      </div>
      <div>
        <label style="margin-top:0;">Target (%)</label>
        <input type="text" class="o-persen" placeholder="100%" value="${escAttr(outObj.targetPersen !== undefined ? outObj.targetPersen : "100%")}" />
      </div>
    </div>
    <div class="grid-2" style="margin-top:6px;margin-bottom:0;">
      <div>
        <label style="margin-top:0;">Satuan Volume (Lampiran II)</label>
        <input type="text" class="o-satuan" placeholder="Laporan" value="${escAttr(outObj.satuanVolume || "Laporan")}" />
      </div>
      <div>
        <label style="margin-top:0;">Jumlah Anggaran Rp (Lampiran I &amp; II)</label>
        <input type="number" class="o-anggaran" min="0" placeholder="0" value="${outObj.anggaran || ""}" />
      </div>
    </div>
  `;

  row.querySelector(".btn-del-out").addEventListener("click", () => {
    const parentList = row.parentElement;
    if (parentList.children.length > 1) {
      row.remove();
      refreshOutputNumbers(parentList);
      syncRingkasanKegiatanTableFromSasaran();
    } else {
      row.querySelector(".o-uraian").value = "";
      row.querySelector(".o-jumlah").value = "";
      row.querySelector(".o-persen").value = "100%";
      row.querySelector(".o-satuan").value = "Laporan";
      row.querySelector(".o-anggaran").value = "";
      syncRingkasanKegiatanTableFromSasaran();
    }
  });

  return row;
}

function refreshOutputNumbers(outListEl) {
  const cards = [...outListEl.querySelectorAll(".output-item-card")];
  cards.forEach((card, idx) => {
    const numEl = card.querySelector(".out-num");
    if (numEl) {
      numEl.textContent = cards.length <= 1 ? "(-)" : `#${idx + 1}`;
    }
  });
}

function createIndikatorSubCard(indObj = { indikator: "", target: "", outputList: [{}] }) {
  const card = document.createElement("div");
  card.className = "indikator-sub-card";
  card.style.cssText = "margin-top:10px;padding:12px;border-left:3px solid #6b1515;border:1px solid #cbd5e1;border-radius:8px;background:#ffffff;";

  card.innerHTML = `
    <div class="section-head" style="margin-bottom:8px;">
      <strong style="font-size:12px;color:#6b1515;">Indikator Kinerja <span class="ind-num"></span> (di bawah Sasaran Kegiatan)</strong>
      <div class="toolbar-right">
        <button type="button" class="btn btn-outline btn-sm btn-add-out">+ Output Indikator</button>
        <button type="button" class="btn btn-danger btn-sm btn-del-ind-card">Hapus Indikator</button>
      </div>
    </div>
    <div class="grid-4" style="margin-bottom:8px;">
      <div style="grid-column: span 3;">
        <label style="margin-top:0;">Indikator Kinerja (Lampiran I &amp; II)</label>
        <input type="text" class="f-ind-item" placeholder="Contoh: Jumlah Kegiatan Kemitraan Dengan Lembaga Pemerintah Yang Terlaksana" value="${escAttr(indObj.indikator || "")}" />
      </div>
      <div>
        <label style="margin-top:0;">Target Indikator (Lampiran I)</label>
        <input type="text" class="f-ind-target" placeholder="Contoh: 12" value="${escAttr(formatTargetBersih(indObj.target || ""))}" />
      </div>
    </div>
    <div class="out-sub-wrap" style="margin-top:8px;padding-top:8px;border-top:1px dashed #cbd5e1;">
      <label style="margin-top:0;color:#1e293b;">Output Indikator Kinerja Kegiatan (1 item = (-), lebih dari 1 item = 1, 2, ...)</label>
      <div class="out-items-list"></div>
    </div>
  `;

  const outListEl = card.querySelector(".out-items-list");
  const outs = indObj.outputList && indObj.outputList.length ? indObj.outputList : [{}];
  outs.forEach(o => outListEl.appendChild(createOutputRow(o)));
  refreshOutputNumbers(outListEl);

  card.querySelector(".btn-add-out").addEventListener("click", () => {
    outListEl.appendChild(createOutputRow());
    refreshOutputNumbers(outListEl);
    syncRingkasanKegiatanTableFromSasaran();
  });

  card.querySelector(".btn-del-ind-card").addEventListener("click", () => {
    const parentList = card.parentElement;
    if (parentList.children.length > 1) {
      card.remove();
      refreshIndikatorNumbersInSasaran(parentList);
      syncRingkasanKegiatanTableFromSasaran();
    } else {
      alert("Minimal harus ada 1 Indikator Kinerja pada setiap Sasaran Kegiatan.");
    }
  });

  return card;
}

function refreshIndikatorNumbersInSasaran(indListEl) {
  [...indListEl.querySelectorAll(".indikator-sub-card")].forEach((iCard, idx) => {
    const numEl = iCard.querySelector(".ind-num");
    if (numEl) numEl.textContent = "#" + (idx + 1);
  });
}

function addSasaranBlock(sasaranObj = { namaKegiatan: "", sasaran: "", indikatorList: [{}] }) {
  const block = document.createElement("div");
  block.className = "sasaran-card";
  block.innerHTML = `
    <div class="sasaran-top">
      <span class="sasaran-title">Sasaran Kegiatan <span class="sasaran-num"></span></span>
      <div class="toolbar-right">
        <button type="button" class="btn btn-secondary btn-sm btn-add-ind">+ Tambah Indikator Kinerja</button>
        <button type="button" class="btn btn-danger btn-sm btn-del-sasaran">Hapus Sasaran</button>
      </div>
    </div>
    <div style="margin-bottom:8px;">
      <label style="margin-top:0;">Nama Kegiatan (masuk ke Lampiran II • Nama Kegiatan)</label>
      <input type="text" class="f-nama-kegiatan" placeholder="Contoh: Hubungan Lembaga Pemerintah" value="${escAttr(sasaranObj.namaKegiatan || "")}" />
    </div>
    <div>
      <label style="margin-top:0;">Sasaran Kegiatan (masuk ke Lampiran I &amp; II • Sasaran Kegiatan)</label>
      <textarea class="f-sasaran" placeholder="Contoh: Terlaksananya Pembinaan Hubungan Kemitraan Dengan Lembaga Pemerintah Yang Sinergis Untuk Mendukung Program Kemhan">${sasaranObj.sasaran || ""}</textarea>
    </div>
    <div class="ind-items-list"></div>
  `;

  const indListEl = block.querySelector(".ind-items-list");
  let initialIndList = [];
  if (Array.isArray(sasaranObj.indikatorList) && sasaranObj.indikatorList.length) {
    initialIndList = sasaranObj.indikatorList;
  } else if (Array.isArray(sasaranObj.kegiatanList) && sasaranObj.kegiatanList.length) {
    initialIndList = [{
      indikator: "",
      target: "",
      outputList: sasaranObj.kegiatanList
    }];
  } else {
    initialIndList = [{}];
  }

  initialIndList.forEach(indItem => indListEl.appendChild(createIndikatorSubCard(indItem)));
  refreshIndikatorNumbersInSasaran(indListEl);

  block.querySelector(".btn-add-ind").addEventListener("click", () => {
    indListEl.appendChild(createIndikatorSubCard());
    refreshIndikatorNumbersInSasaran(indListEl);
    syncRingkasanKegiatanTableFromSasaran();
  });

  block.querySelector(".btn-del-sasaran").addEventListener("click", () => {
    if (sasaranContainer.children.length > 1) {
      block.remove();
      refreshSasaranNumbers();
      syncRingkasanKegiatanTableFromSasaran();
    } else {
      alert("Minimal harus ada 1 Sasaran Kegiatan.");
    }
  });

  sasaranContainer.appendChild(block);
  refreshSasaranNumbers();
}

function refreshSasaranNumbers() {
  [...sasaranContainer.querySelectorAll(".sasaran-card")].forEach((card, i) => {
    card.querySelector(".sasaran-num").textContent = "#" + (i + 1);
  });
}

function syncRingkasanKegiatanTableFromSasaran() {
  if (!kegiatanAnggaranBody) return;
  const rows = [];

  [...sasaranContainer.querySelectorAll(".sasaran-card")].forEach(sCard => {
    const namaKegiatan = sCard.querySelector(".f-nama-kegiatan")?.value.trim() || "-";
    [...sCard.querySelectorAll(".indikator-sub-card")].forEach((iCard, iIdx) => {
      const indNama = iCard.querySelector(".f-ind-item")?.value.trim() || `Indikator #${iIdx + 1}`;
      const outCards = [...iCard.querySelectorAll(".output-item-card")];
      const totalOut = outCards.length;

      outCards.forEach((oCard, oIdx) => {
        rows.push({
          namaKegiatan,
          indikatorNama: indNama,
          outNo: formatNomorOutput(totalOut, oIdx),
          uraian: oCard.querySelector(".o-uraian")?.value.trim() || "",
          targetJumlah: formatTargetBersih(oCard.querySelector(".o-jumlah")?.value.trim() || "") || "-",
          targetPersen: oCard.querySelector(".o-persen")?.value.trim() || "100%",
          satuanVolume: oCard.querySelector(".o-satuan")?.value.trim() || "Laporan",
          anggaran: Number(oCard.querySelector(".o-anggaran")?.value || 0)
        });
      });
    });
  });

  const thead = kegiatanAnggaranBody.closest("table")?.querySelector("thead");
  if (thead) {
    thead.innerHTML = `
      <tr>
        <th style="width:16%;">Nama Kegiatan</th>
        <th style="width:20%;">Indikator Kinerja</th>
        <th style="width:30%;">Output Indikator Kinerja</th>
        <th style="width:8%;">Jml</th>
        <th style="width:8%;">%</th>
        <th style="width:10%;">Satuan</th>
        <th style="width:8%;">Anggaran</th>
      </tr>
    `;
  }

  if (!rows.length) {
    kegiatanAnggaranBody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#64748b;">Belum ada rincian output &amp; anggaran.</td></tr>`;
    return;
  }

  kegiatanAnggaranBody.innerHTML = rows.map(r => `
    <tr>
      <td>${r.namaKegiatan}</td>
      <td>${r.indikatorNama}</td>
      <td><strong>${r.outNo}</strong> ${r.uraian || "-"}</td>
      <td style="text-align:center;">${r.targetJumlah || "-"}</td>
      <td style="text-align:center;">${formatPersenTeks(r.targetPersen) || "100%"}</td>
      <td style="text-align:center;">${r.satuanVolume || "Laporan"}</td>
      <td>${formatRpDash(r.anggaran)}</td>
    </tr>
  `).join("");
}

document.getElementById("btnTambahKegiatanAnggaran")?.addEventListener("click", () => {
  const firstOutList = sasaranContainer.querySelector(".sasaran-card .indikator-sub-card .out-items-list");
  if (firstOutList) {
    firstOutList.appendChild(createOutputRow());
    refreshOutputNumbers(firstOutList);
    syncRingkasanKegiatanTableFromSasaran();
  }
});

sasaranContainer?.addEventListener("input", syncRingkasanKegiatanTableFromSasaran);

function collectFormData() {
  const sasaranList = [];
  let totalAnggaran = 0;
  const kegiatanAnggaranList = [];

  [...sasaranContainer.querySelectorAll(".sasaran-card")].forEach(sCard => {
    const namaKegiatan = sCard.querySelector(".f-nama-kegiatan")?.value.trim() || "";
    const sasaranText = sCard.querySelector(".f-sasaran")?.value.trim() || "";
    const indikatorList = [];

    [...sCard.querySelectorAll(".indikator-sub-card")].forEach(iCard => {
      const indikator = iCard.querySelector(".f-ind-item")?.value.trim() || "";
      const target = formatTargetBersih(iCard.querySelector(".f-ind-target")?.value.trim() || "");
      const outCards = [...iCard.querySelectorAll(".output-item-card")];
      const totalOut = outCards.length;
      const outputList = [];

      outCards.forEach((oCard, oIdx) => {
        const uraian = oCard.querySelector(".o-uraian")?.value.trim() || "";
        const targetJumlah = formatTargetBersih(oCard.querySelector(".o-jumlah")?.value.trim() || "") || "-";
        const targetPersen = oCard.querySelector(".o-persen")?.value.trim() || "100%";
        const satuanVolume = oCard.querySelector(".o-satuan")?.value.trim() || "Laporan";
        const anggaran = Number(oCard.querySelector(".o-anggaran")?.value || 0);

        if (uraian || anggaran > 0 || (targetJumlah && targetJumlah !== "-")) {
          totalAnggaran += anggaran;
          const outItem = {
            no: formatNomorOutput(totalOut, oIdx),
            namaKegiatan,
            sasaran: sasaranText,
            indikator,
            uraian,
            targetJumlah,
            targetPersen,
            satuanVolume,
            anggaran
          };
          outputList.push(outItem);
          kegiatanAnggaranList.push(outItem);
        }
      });

      if (indikator || target || outputList.length > 0) {
        indikatorList.push({
          indikator,
          target,
          outputList
        });
      }
    });

    if (namaKegiatan || sasaranText || indikatorList.length > 0) {
      sasaranList.push({
        namaKegiatan,
        sasaran: sasaranText,
        indikatorList: indikatorList.length ? indikatorList : [{}]
      });
    }
  });

  const level = selectLevel.value;
  const eselon1Id = selectEselon1.value;
  const eselon1Nama = selectEselon1.options[selectEselon1.selectedIndex]?.text || "KEMENTERIAN PERTAHANAN RI";
  const eselon2Id = level !== "eselon1" ? selectEselon2.value : "";
  const eselon2Nama = level !== "eselon1" ? (selectEselon2.options[selectEselon2.selectedIndex]?.text || "") : "";
  const bagianNama = (level === "bagian" || level === "subbag") ? (selectBagian.options[selectBagian.selectedIndex]?.text || "") : "";
  const subbagNama = level === "subbag" ? (selectSubbag.options[selectSubbag.selectedIndex]?.text || "") : "";

  const tahun = document.getElementById("tahunAnggaran").value.trim();
  const lampiranSisipan = document.getElementById("lampiranSisipan").value.trim();
  const lampiranTahun = document.getElementById("lampiranTahun").value.trim() || tahun;
  const unitKegiatanLabel = document.getElementById("unitKegiatanLabel").value.trim()
    || subbagNama || bagianNama || eselon2Nama || eselon1Nama;

  return {
    id: "PK-" + Date.now(),
    createdAt: new Date().toLocaleString("id-ID"),
    createdBy: currentUser?.username || "",
    tahun,
    lampiranSisipan,
    lampiranTahun,
    unitKegiatanLabel,
    tempatTanggal: document.getElementById("tempatTanggal").value.trim(),
    level,
    eselon1Id,
    eselon1: eselon1Nama,
    eselon2Id,
    eselon2: eselon2Nama,
    bagian: bagianNama,
    subbag: subbagNama || bagianNama || eselon2Nama || eselon1Nama,
    pihakPertama: {
      nama: document.getElementById("p1Nama").value.trim(),
      jabatan: document.getElementById("p1Jabatan").value.trim(),
      jabatanSingkat: document.getElementById("p1JabatanSingkat").value.trim(),
      pangkat: document.getElementById("p1Pangkat").value.trim()
    },
    pihakKedua: {
      nama: document.getElementById("p2Nama").value.trim(),
      jabatan: document.getElementById("p2Jabatan").value.trim(),
      jabatanSingkat: document.getElementById("p2JabatanSingkat").value.trim(),
      pangkat: document.getElementById("p2Pangkat").value.trim()
    },
    sasaranList,
    kegiatanAnggaranList,
    totalAnggaran
  };
}

function populateFormFromData(data) {
  document.getElementById("tahunAnggaran").value = data.tahun || "2027";
  document.getElementById("lampiranSisipan").value = data.lampiranSisipan || "";
  document.getElementById("lampiranTahun").value = data.lampiranTahun || data.tahun || "2027";
  document.getElementById("unitKegiatanLabel").value = data.unitKegiatanLabel || "";
  document.getElementById("tempatTanggal").value = data.tempatTanggal || "";
  if (data.level) selectLevel.value = data.level;
  refreshUnitDropdowns();

  document.getElementById("p1Nama").value = data.pihakPertama?.nama || "";
  document.getElementById("p1Jabatan").value = data.pihakPertama?.jabatan || "";
  document.getElementById("p1JabatanSingkat").value = data.pihakPertama?.jabatanSingkat || "";
  document.getElementById("p1Pangkat").value = data.pihakPertama?.pangkat || "";
  document.getElementById("p2Nama").value = data.pihakKedua?.nama || "";
  document.getElementById("p2Jabatan").value = data.pihakKedua?.jabatan || "";
  document.getElementById("p2JabatanSingkat").value = data.pihakKedua?.jabatanSingkat || "";
  document.getElementById("p2Pangkat").value = data.pihakKedua?.pangkat || "";

  sasaranContainer.innerHTML = "";
  const sList = (data.sasaranList && data.sasaranList.length) ? structuredClone(data.sasaranList) : [{}];
  sList.forEach(addSasaranBlock);
  syncRingkasanKegiatanTableFromSasaran();
}

// ==========================================
// RENDER DOKUMEN PK 3 LEMBARAN:
// - LEMBAR 1: PERNYATAAN PK (PORTRAIT)
// - LEMBAR 2: LAMPIRAN I PK (PORTRAIT)
// - LEMBAR 3: LAMPIRAN II PK (LANDSCAPE)
// ==========================================
function formatJudulJabatanPk(jabatanStr) {
  const raw = String(jabatanStr || "").trim().replace(/\bhubungan\b/gi, "Hubungan");
  if (!raw) return "";
  return raw.replace(/\s+(Biro\s+Infohan\s+Setjen\s+Kemhan.*)$/i, "<br />$1");
}

function formatJabatanTtdRingkas(jabatanStr) {
  const raw = String(jabatanStr || "").trim().replace(/\bhubungan\b/gi, "Hubungan");
  if (!raw) return "";
  const cleaned = raw
    .replace(/\s+(?:Bag\.?\s*)?Hubmitra\s+Biro\s+Infohan\s+Setjen\s+Kemhan.*$/i, "")
    .replace(/\s+Biro\s+Infohan\s+Setjen\s+Kemhan.*$/i, "")
    .replace(/\s+Setjen\s+Kemhan.*$/i, "")
    .replace(/,+$/g, "")
    .trim();
  return cleaned ? `${cleaned},` : "";
}

function renderPerjanjianKinerja(data) {
  currentActiveDoc = data;

  const judulJabatanP1 = formatJudulJabatanPk(data.pihakPertama.jabatan);
  const p1TtdJabatan = formatJabatanTtdRingkas(data.pihakPertama.jabatanSingkat || data.pihakPertama.jabatan);
  const p2TtdJabatan = formatJabatanTtdRingkas(data.pihakKedua.jabatanSingkat || data.pihakKedua.jabatan);

  let lampiranRowsHtml = "";

  (data.sasaranList || []).forEach((sObj, sIdx) => {
    const inds = sObj.indikatorList && sObj.indikatorList.length ? sObj.indikatorList : [{}];
    const cleanSasaran = String(sObj.sasaran || "").replace(/^\s*\d+[\.\)]\s*/, "");
    const sasaranNo = sIdx + 1;
    const isMultiple = inds.length > 1;

    inds.forEach((ind, idx) => {
      const cleanIndikator = String(ind.indikator || "").replace(/^\s*(?:\d+[\.\)]|-)\s*/, "");
      const prefixMarker = isMultiple ? `${idx + 1}.` : "-";
      const rowClasses = [];
      if (idx > 0) rowClasses.push("ind-sub-row");
      if (idx < inds.length - 1) rowClasses.push("ind-has-next");
      const targetBersih = formatTargetBersih(ind.target);

      lampiranRowsHtml += `
        <tr class="${rowClasses.join(" ")}">
          ${idx === 0 ? `<td rowspan="${inds.length}" style="text-align:center;">${sasaranNo}.</td>` : ""}
          ${idx === 0 ? `<td rowspan="${inds.length}">${cleanSasaran}</td>` : ""}
          <td class="col-ind">
            <div class="ind-inline-wrap">
              <span class="ind-inline-num">${prefixMarker}</span>
              <span class="ind-inline-text">${cleanIndikator}</span>
            </div>
          </td>
          <td class="col-tgt" style="text-align:center;">${targetBersih}</td>
        </tr>
      `;
    });
  });

  const kopBaris1 = data.level === "eselon1"
    ? "KEMENTERIAN PERTAHANAN REPUBLIK INDONESIA"
    : "Sekretariat Jenderal Kemhan RI";
  const kopBaris2 = data.level === "eselon1"
    ? (data.eselon1 || "SEKRETARIAT JENDERAL")
    : (data.eselon2 || "Biro Infohan Setjen Kemhan");

  const kopHtml = `
    <div class="kop-resmi">
      <img src="logo.png" class="kop-logo" alt="Lambang Kemhan" crossorigin="anonymous" />
      <div class="kop-teks">
        <p>${kopBaris1}</p>
        <p>${kopBaris2}</p>
      </div>
    </div>
  `;

  const tahunLampiran = data.lampiranTahun || data.tahun;
  const satkerLampiran = data.eselon2 || data.eselon1 || "Biro Infohan Setjen Kemhan";

  // Header kanan atas Lembar Kedua: Lampiran I
  const lampiran1KananHtml = `
    <div class="lampiran-kanan-wrap">
      <div class="lampiran-kanan-atas">
        <span>Lampiran I Perjanjian Kinerja</span><br />
        <span>${satkerLampiran} Tahun ${tahunLampiran}</span>
      </div>
    </div>
  `;

  // Header kanan atas Lembar Ketiga: Lampiran II
  const lampiran2KananHtml = `
    <div class="lampiran-kanan-wrap">
      <div class="lampiran-kanan-atas">
        <span>Lampiran II Perjanjian Kinerja</span><br />
        <span>${satkerLampiran} Tahun ${tahunLampiran}</span>
      </div>
    </div>
  `;

  const kegList = data.kegiatanAnggaranList || [];
  const rincianRowsHtml = kegList.length
    ? kegList.map((k, idx) => `
        <tr>
          <td style="width:28px;">${idx + 1}.</td>
          <td class="col-keg">${k.uraian || "-"}</td>
          <td class="col-rp">${formatRpDash(k.anggaran)}</td>
        </tr>
      `).join("")
    : `
        <tr>
          <td style="width:28px;">-</td>
          <td class="col-keg">Belum ada rincian kegiatan</td>
          <td class="col-rp">${formatRpDash(0)}</td>
        </tr>
      `;

  const kegiatanAnggaranHtml = `
    <div class="kegiatan-anggaran-box">
      <div class="kegiatan-anggaran-title">Kegiatan dan Anggaran:</div>
      <p class="kegiatan-anggaran-ringkasan">
        Kegiatan ${data.unitKegiatanLabel || data.bagian || data.eselon2 || "Biro Infohan Setjen Kemhan"} Tahun ${data.tahun},
        dengan anggaran sebesar ${formatRpDash(data.totalAnggaran)} (didapat dari penjumlahan dengan rincian kegiatan sebagai berikut :
      </p>
      <table class="rincian-keg-table">
        <thead>
          <tr>
            <th colspan="2">Kegiatan :</th>
            <th class="col-rp">Anggaran :</th>
          </tr>
        </thead>
        <tbody>
          ${rincianRowsHtml}
        </tbody>
      </table>
    </div>
  `;

  const ttdBlokHtml = `
    <div class="ttd-row" style="display:flex;align-items:stretch;justify-content:space-between;gap:24px;margin-top:24px;text-align:center;">
      <div class="ttd-col" style="flex:1;display:flex;flex-direction:column;text-align:center;">
        <div class="ttd-top" style="text-align:center;">
          <div class="ttd-tanggal" style="text-align:center;">&nbsp;</div>
          <div class="ttd-jabatan" style="text-align:center;">Pihak Kedua<br />${p2TtdJabatan}</div>
        </div>
        <div class="ttd-bottom" style="margin-top:auto;padding-top:28px;text-align:center;">
          <div class="ttd-space" style="height:36px;"></div>
          <div class="ttd-nama" style="text-align:center;">${data.pihakKedua.nama}</div>
          <div class="ttd-pangkat" style="text-align:center;">${data.pihakKedua.pangkat}</div>
        </div>
      </div>
      <div class="ttd-col" style="flex:1;display:flex;flex-direction:column;text-align:center;">
        <div class="ttd-top" style="text-align:center;">
          <div class="ttd-tanggal" style="text-align:center;">${data.tempatTanggal}</div>
          <div class="ttd-jabatan" style="text-align:center;">Pihak Pertama<br />${p1TtdJabatan}</div>
        </div>
        <div class="ttd-bottom" style="margin-top:auto;padding-top:28px;text-align:center;">
          <div class="ttd-space" style="height:36px;"></div>
          <div class="ttd-nama" style="text-align:center;">${data.pihakPertama.nama}</div>
          <div class="ttd-pangkat" style="text-align:center;">${data.pihakPertama.pangkat}</div>
        </div>
      </div>
    </div>
  `;

  // ==========================================
  // LEMBAR KETIGA (LAMPIRAN II - LANDSCAPE)
  // - Nama Kegiatan cukup 1x (rowspan seluruh baris)
  // - Sasaran Kegiatan & Indikator Kinerja berurutan per baris
  // - Output Indikator Kinerja: "-" jika 1, atau "1.", "2.", dst. jika > 1 per indikator
  // - Target bersih tanpa "Target :"
  // ==========================================
  const lampiran3Entries = [];
  let indSeq = 0;

  (data.sasaranList || []).forEach(sObj => {
    const sasaranTeks = String(sObj.sasaran || "").replace(/^\s*\d+[\.\)]\s*/, "").trim() || "-";
    const inds = Array.isArray(sObj.indikatorList) && sObj.indikatorList.length ? sObj.indikatorList : [{}];

    inds.forEach(indObj => {
      indSeq += 1;
      const indTeks = String(indObj.indikator || "").replace(/^\s*(?:\d+[\.\)]|-)\s*/, "").trim() || "-";
      const outs = Array.isArray(indObj.outputList) && indObj.outputList.length
        ? indObj.outputList
        : [{ uraian: "-", targetJumlah: "-", targetPersen: "100%", satuanVolume: "Laporan", anggaran: 0 }];
      const totalOut = outs.length;

      outs.forEach((o, oIdx) => {
        const cleanOut = String(o.uraian || "-").replace(/^\s*(?:\d+[\.\)]|-)\s*/, "").trim();
        const markerOut = formatNomorOutput(totalOut, oIdx);
        const jmlTampil = formatTargetBersih(o.targetJumlah) || "-";
        const persenTampil = formatPersenTeks(o.targetPersen) || "100%";
        const satuanTampil = o.satuanVolume || "Laporan";

        lampiran3Entries.push({
          indSeq,
          sasaranTeks,
          indTeks,
          markerOut,
          cleanOut,
          jmlTampil,
          persenTampil,
          satuanTampil,
          anggaranRp: formatRpDash(o.anggaran)
        });
      });
    });
  });

  const namaKegiatanTunggalL3 = String(
    (data.sasaranList || []).find(s => String(s.namaKegiatan || "").trim())?.namaKegiatan
    || data.unitKegiatanLabel
    || data.subbag
    || data.bagian
    || data.eselon2
    || data.eselon1
    || "-"
  ).trim();

const totalL3Rows = lampiran3Entries.length;
 // ==========================================
  // LEMBAR KETIGA (LAMPIRAN II - LANDSCAPE)
  // - Nama Kegiatan 1x (rowspan seluruh baris)
  // - Sasaran Kegiatan 1x per sasaran (rowspan & nomor "-") jika Indikator > 1
  // - Output Indikator Kinerja menyatu per Indikator dengan nomor "-" jika > 1
  // - Target bersih tanpa "Target :"
  // ==========================================
  const lampiran3RowsHtml = [];
  let indSeq = 0;

  const sasaranGroups = (data.sasaranList || []).map(sObj => {
    const sasaranTeks = String(sObj.sasaran || "").replace(/^\s*\d+[\.\)]\s*/, "").trim() || "-";
    const rawInds = Array.isArray(sObj.indikatorList) && sObj.indikatorList.length ? sObj.indikatorList : [{}];

    const indEntries = rawInds.map(indObj => {
      indSeq += 1;
      const indTeks = String(indObj.indikator || "").replace(/^\s*(?:\d+[\.\)]|-)\s*/, "").trim() || "-";
      const outs = Array.isArray(indObj.outputList) && indObj.outputList.length
        ? indObj.outputList
        : [{ uraian: "-", targetJumlah: "-", targetPersen: "100%", satuanVolume: "Laporan", anggaran: 0 }];

      const outTeksGabung = outs
        .map(o => `- ${String(o.uraian || "-").replace(/^\s*(?:\d+[\.\)]|-)\s*/, "").trim()}`)
        .join("<br />");

      const jmlGabung = outs
        .map(o => formatTargetBersih(o.targetJumlah) || "-")
        .join("<br />");

      const persenGabung = outs
        .map(o => formatPersenTeks(o.targetPersen) || "100%")
        .join("<br />");

      const satuanGabung = outs
        .map(o => o.satuanVolume || "Laporan")
        .join("<br />");

      const anggaranGabung = outs
        .map(o => formatRpDash(o.anggaran))
        .join("<br />");

      return {
        indSeq,
        indTeks,
        outTeksGabung,
        jmlGabung,
        persenGabung,
        satuanGabung,
        anggaranGabung
      };
    });

    return {
      sasaranTeks,
      hasMultipleInd: indEntries.length > 1,
      indEntries
    };
  });

  const totalL3Rows = sasaranGroups.reduce((sum, g) => sum + g.indEntries.length, 0);
  const namaKegiatanTunggalL3 = String(
    (data.sasaranList || []).find(s => String(s.namaKegiatan || "").trim())?.namaKegiatan
    || data.unitKegiatanLabel
    || data.subbag
    || data.bagian
    || data.eselon2
    || data.eselon1
    || "-"
  ).trim();

  let isFirstOverallRow = true;

  sasaranGroups.forEach(grp => {
    const sasaranSpan = grp.indEntries.length;
    const sasaranMarker = grp.hasMultipleInd ? "-" : `${grp.indEntries[0]?.indSeq || 1}.`;

    grp.indEntries.forEach((entry, idxInGrp) => {
      lampiran3RowsHtml.push(`
        <tr>
          ${isFirstOverallRow ? `<td rowspan="${totalL3Rows}" class="l3-center">1.</td>` : ""}
          ${isFirstOverallRow ? `<td rowspan="${totalL3Rows}" class="l3-justify">${namaKegiatanTunggalL3}</td>` : ""}
          ${idxInGrp === 0 ? `<td rowspan="${sasaranSpan}" class="l3-item">${sasaranMarker} ${grp.sasaranTeks}</td>` : ""}
          <td class="l3-item">${entry.indSeq}. ${entry.indTeks}</td>
          <td class="l3-justify">${entry.outTeksGabung}</td>
          <td class="l3-center">${entry.jmlGabung}</td>
          <td class="l3-center">${entry.persenGabung}</td>
          <td class="l3-center">${entry.satuanGabung}</td>
          <td class="col-rp l3-justify" style="white-space:nowrap;">${entry.anggaranGabung}</td>
        </tr>
      `);
      isFirstOverallRow = false;
    });
  });

  const lembaran3Html = `
    <div id="lembaran3" class="lembaran lembaran-landscape">
      ${lampiran2KananHtml}

      <div class="judul-pk">
        PERJANJIAN KINERJA<br />
        ${judulJabatanP1}<br />
        TAHUN ${data.tahun}
      </div>

      <table class="lampiran-table lampiran3-table">
        <thead>
          <tr>
            <th rowspan="2" style="width:32px;">No.</th>
            <th rowspan="2" style="width:11%;">Nama Kegiatan</th>
            <th rowspan="2" style="width:22%;">Sasaran Kegiatan</th>
            <th rowspan="2" style="width:18%;">Indikator Kinerja</th>
            <th rowspan="2" style="width:18%;">Output Indikator Kinerja Kegiatan</th>
            <th colspan="2" style="width:10%;">Target Kinerja</th>
            <th rowspan="2" style="width:6%;">Satuan Volume</th>
            <th rowspan="2" style="width:11%;">Jumlah Anggaran Rp</th>
          </tr>
          <tr>
            <th style="width:6%;">Jumlah</th>
            <th style="width:4%;">%</th>
          </tr>
          <tr class="kol-nomor-bar">
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th>5</th>
            <th>6</th>
            <th>7</th>
            <th>8</th>
            <th>9</th>
          </tr>
        </thead>
        <tbody>
          ${lampiran3RowsHtml.join("") || `<tr><td colspan="9" style="text-align:center;">Belum ada rincian kegiatan, sasaran, indikator, dan output</td></tr>`}
        </tbody>
      </table>

      ${ttdBlokHtml}
    </div>
  `;

  dokumenPK.innerHTML = `
    <div id="lembaran1" class="lembaran">
      ${kopHtml}

      <div class="judul-pk">
        PERNYATAAN PERJANJIAN KINERJA<br />
        ${judulJabatanP1}<br />
        TAHUN ${data.tahun}
      </div>

      <div class="doc-body-block">
        <p class="paragraf">Dalam rangka mewujudkan manajemen pemerintahan yang efektif, transparan dan akuntabel serta berorientasi pada hasil, kami yang bertanda tangan di bawah ini:</p>

        <table class="identitas-table">
          <tr>
            <td style="width:100px;">Nama</td>
            <td style="width:14px;">:</td>
            <td>${data.pihakPertama.nama}</td>
          </tr>
          <tr>
            <td>Jabatan</td>
            <td>:</td>
            <td>${data.pihakPertama.jabatan}</td>
          </tr>
        </table>
        <p class="paragraf">Selanjutnya disebut Pihak Pertama.</p>

        <table class="identitas-table">
          <tr>
            <td style="width:100px;">Nama</td>
            <td style="width:14px;">:</td>
            <td>${data.pihakKedua.nama}</td>
          </tr>
          <tr>
            <td>Jabatan</td>
            <td>:</td>
            <td>${data.pihakKedua.jabatan}</td>
          </tr>
        </table>
        <p class="paragraf">Selaku atasan langsung Pihak Pertama, selanjutnya disebut Pihak Kedua.</p>

        <p class="paragraf">Pihak Pertama berjanji akan mewujudkan target kinerja sesuai lampiran Perjanjian Kinerja ini, dalam rangka mencapai target kinerja jangka pendek dan jangka menengah yang telah ditetapkan dalam dokumen perencanaan. Keberhasilan dan kegagalan pencapaian target kinerja tersebut menjadi tanggung jawab kami.</p>

        <p class="paragraf">Pihak Kedua akan memberikan supervisi yang diperlukan serta akan melakukan evaluasi terhadap capaian kinerja dari perjanjian ini dan mengambil tindakan yang diperlukan dalam rangka pemberian penghargaan dan sanksi.</p>
      </div>

      ${ttdBlokHtml}
    </div>

    <div id="lembaran2" class="lembaran">
      ${lampiran1KananHtml}

      <div class="judul-pk">
        PERJANJIAN KINERJA<br />
        ${judulJabatanP1}<br />
        TAHUN ${data.tahun}
      </div>

      <table class="lampiran-table">
        <thead>
          <tr>
            <th style="width:40px;">No</th>
            <th style="width:27%;">Sasaran Kegiatan</th>
            <th style="width:53%;">Indikator Kinerja</th>
            <th style="width:12%;">Target</th>
          </tr>
        </thead>
        <tbody>
          ${lampiranRowsHtml || `<tr><td colspan="4" style="text-align:center;">Belum ada rincian sasaran dan indikator</td></tr>`}
        </tbody>
      </table>

      ${kegiatanAnggaranHtml}
      ${ttdBlokHtml}
    </div>

    ${lembaran3Html}
  `;

  showView("hasil");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// DATA JABATAN PEJABAT (MENGIKUTI ESELON II TERPILIH) & DAFTAR NOMINATIF
// ==========================================
function parsePangkatDanNipNrp(rawStr) {
  const txt = String(rawStr || "").trim();
  if (!txt) return { pangkatKorpsGolRuang: "-", nipNrp: "-" };

  const match = txt.match(/^(.*?)\s+((?:NIP|NRP)\.?\s*[\d\s./-]+)$/i);
  if (match) {
    return {
      pangkatKorpsGolRuang: match[1].trim() || "-",
      nipNrp: match[2].trim() || "-"
    };
  }
  return { pangkatKorpsGolRuang: txt, nipNrp: "-" };
}

function collectJabatanExportRows() {
  const isAdmin = normalizeRoleValue(currentUser?.role) === "admin";
  const activeE1 = getActiveEselon1Object();
  const activeE2 = getActiveEselon2Object();
  const rows = [];

  if (!activeE1 && !activeE2) return rows;

  if (isAdmin && activeE1 && (activeE1.namaPejabat || activeE1.jabatanPimpinan)) {
    const parsedE1 = parsePangkatDanNipNrp(activeE1.pangkatNrpNip);
    rows.push({
      Nama: activeE1.namaPejabat || "-",
      "Pangkat/Korps/Golongan/Ruang": parsedE1.pangkatKorpsGolRuang,
      "NIP/NRP": parsedE1.nipNrp,
      Jabatan: activeE1.jabatanPimpinan || "-",
      Ket: activeE1.namaUnit || "Eselon I"
    });
  }

  if (activeE2) {
    const unitLabel = activeE2.namaUnit || "Eselon II";
    if (activeE2.namaPejabat || activeE2.jabatanPimpinan) {
      const parsedE2 = parsePangkatDanNipNrp(activeE2.pangkatNrpNip);
      rows.push({
        Nama: activeE2.namaPejabat || "-",
        "Pangkat/Korps/Golongan/Ruang": parsedE2.pangkatKorpsGolRuang,
        "NIP/NRP": parsedE2.nipNrp,
        Jabatan: activeE2.jabatanPimpinan || "-",
        Ket: unitLabel
      });
    }

    (activeE2.bagianList || []).forEach(bag => {
      if (bag.namaKabag || bag.jabatanKabag) {
        const parsedBag = parsePangkatDanNipNrp(bag.pangkatKabag);
        rows.push({
          Nama: bag.namaKabag || "-",
          "Pangkat/Korps/Golongan/Ruang": parsedBag.pangkatKorpsGolRuang,
          "NIP/NRP": parsedBag.nipNrp,
          Jabatan: bag.jabatanKabag || "-",
          Ket: bag.namaBagian || unitLabel
        });
      }

      (bag.subbagList || []).forEach(sub => {
        if (sub.namaPejabat || sub.jabatanKasubbag || sub.namaSubbag) {
          const parsedSub = parsePangkatDanNipNrp(sub.pangkatNrpNip);
          rows.push({
            Nama: sub.namaPejabat || "-",
            "Pangkat/Korps/Golongan/Ruang": parsedSub.pangkatKorpsGolRuang,
            "NIP/NRP": parsedSub.nipNrp,
            Jabatan: sub.jabatanKasubbag || sub.namaSubbag || "-",
            Ket: sub.namaSubbag || unitLabel
          });
        }
      });
    });
  }

  return rows;
}

function collectNominatifRowsForEselon2(e2) {
  const rows = [];
  if (!e2) return rows;

  const unitLabel = String(e2.namaUnit || "").trim() || "Biro Infohan Setjen Kemhan";

  if (e2.namaPejabat || e2.jabatanPimpinan) {
    const p = parsePangkatDanNipNrp(e2.pangkatNrpNip);
    rows.push({
      nama: e2.namaPejabat || "-",
      pangkat: p.pangkatKorpsGolRuang,
      nip: p.nipNrp,
      jabatan: e2.jabatanPimpinan || "-",
      unit: unitLabel
    });
  }

  (e2.stafList || []).forEach(s => {
    const p = parsePangkatDanNipNrp(s.pangkatNrpNip);
    rows.push({
      nama: s.nama || "-",
      pangkat: p.pangkatKorpsGolRuang,
      nip: p.nipNrp,
      jabatan: s.jabatan || "Staf",
      unit: s.keterangan || unitLabel
    });
  });

  (e2.bagianList || []).forEach(bag => {
    if (bag.namaKabag || bag.jabatanKabag) {
      const p = parsePangkatDanNipNrp(bag.pangkatKabag);
      rows.push({
        nama: bag.namaKabag || "-",
        pangkat: p.pangkatKorpsGolRuang,
        nip: p.nipNrp,
        jabatan: bag.jabatanKabag || "-",
        unit: bag.namaBagian || unitLabel
      });
    }

    (bag.subbagList || []).forEach(sub => {
      if (sub.namaPejabat || sub.jabatanKasubbag || sub.namaSubbag) {
        const p = parsePangkatDanNipNrp(sub.pangkatNrpNip);
        rows.push({
          nama: sub.namaPejabat || "-",
          pangkat: p.pangkatKorpsGolRuang,
          nip: p.nipNrp,
          jabatan: sub.jabatanKasubbag || sub.namaSubbag || "-",
          unit: sub.namaSubbag || unitLabel
        });
      }
      (sub.stafList || []).forEach(s => {
        const p = parsePangkatDanNipNrp(s.pangkatNrpNip);
        rows.push({
          nama: s.nama || "-",
          pangkat: p.pangkatKorpsGolRuang,
          nip: p.nipNrp,
          jabatan: s.jabatan || "Staf",
          unit: s.keterangan || sub.namaSubbag || unitLabel
        });
      });
    });
  });

  return rows;
}

function renderRekapPejabatTable() {
  const tbody = document.getElementById("rekapPejabatBody");
  if (!tbody) return;

  const activeE2 = getActiveEselon2Object();
  const unitLabel = String(activeE2?.namaUnit || "").trim() || "Biro Infohan Setjen Kemhan";

  const exportArea = document.getElementById("jabatanExportArea") || tbody.closest(".box, section") || tbody.parentElement?.parentElement;
  if (exportArea) {
    const heading = exportArea.querySelector("h2, h3, h4, strong");
    if (heading && !heading.dataset.baseTitle) {
      heading.dataset.baseTitle = heading.textContent.trim();
    }
    if (heading) {
      heading.textContent = `${heading.dataset.baseTitle || "Data Jabatan Pejabat (Perjanjian Kinerja)"} • ${unitLabel}`;
    }
  }

  const rows = collectJabatanExportRows();
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#64748b;">Belum ada data jabatan pejabat pada ${unitLabel}.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map(r => `
    <tr>
      <td>${r.Nama}</td>
      <td>${r["Pangkat/Korps/Golongan/Ruang"]}</td>
      <td>${r["NIP/NRP"]}</td>
      <td>${r.Jabatan}</td>
      <td>${r.Ket}</td>
    </tr>
  `).join("");
}

function renderDaftarNominatifTable() {
  const tbody = document.getElementById("daftarNominatifBody");
  if (!tbody) return;

  const activeE2 = getActiveEselon2Object();
  const unitName = String(activeE2?.namaUnit || "").trim() || "Biro Infohan Setjen Kemhan";
  const unitNameUpper = unitName.toUpperCase();
  const titleText = `Daftar Nominatif ${unitName}`;
  const kopTabelText = `DAFTAR NOMINATIF ${unitNameUpper}`;

  const headingEl = document.getElementById("judulDaftarNominatifEselon2");
  if (headingEl) {
    headingEl.textContent = titleText;
  }

  const tableEl = tbody.closest("table");
  const nomCard = tableEl?.parentElement?.parentElement || document.getElementById("masterSection") || document;

  [...nomCard.querySelectorAll("h2, h3, h4, strong")].forEach(el => {
    if (tableEl && tableEl.contains(el)) return;
    const txt = String(el.textContent || "").trim();
    if (/^Daftar Nominatif\b/i.test(txt)) {
      el.textContent = titleText;
    }
  });

  const allBlocks = [...nomCard.querySelectorAll("div, p, h2, h3, h4, caption")].filter(el => {
    if (!tableEl || el.contains(tableEl) || tableEl.contains(el)) return false;
    const txt = String(el.textContent || "").trim().toUpperCase();
    return txt.includes("DAFTAR NOMINATIF") && (
      txt.includes("PEJABAT DAN STAF") ||
      txt.includes("BIRO INFORMASI PERTAHANAN") ||
      txt.includes("SETJEN KEMHAN") ||
      el.dataset.isNominatifKop === "1"
    );
  });

  if (allBlocks.length) {
    const targetKop = allBlocks[allBlocks.length - 1];
    targetKop.dataset.isNominatifKop = "1";
    targetKop.textContent = kopTabelText;
  }

  const rows = collectNominatifRowsForEselon2(activeE2);
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;">Belum ada data nominatif untuk ${escAttr(titleText)}.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map((r, i) => `
    <tr>
      <td style="text-align:center;">${i + 1}.</td>
      <td>${r.nama}</td>
      <td>${r.pangkat}</td>
      <td>${r.nip}</td>
      <td>${r.jabatan}</td>
      <td>${r.unit}</td>
    </tr>
  `).join("");
}

document.getElementById("btnExportPejabatExcel").addEventListener("click", () => {
  syncDomToDbPejabat();
  renderRekapPejabatTable();

  const rows = collectJabatanExportRows();
  if (!rows.length) {
    alert("Tidak ada data jabatan untuk diunduh ke Excel.");
    return;
  }

  if (typeof XLSX === "undefined") {
    alert("Pustaka Excel belum termuat.");
    return;
  }

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Data Jabatan");
  XLSX.writeFile(wb, "Daftar_Jabatan_Kemhan.xlsx");
});

document.getElementById("btnDownloadJabatanPdf").addEventListener("click", async () => {
  syncDomToDbPejabat();
  renderRekapPejabatTable();

  const targetEl = document.getElementById("jabatanExportArea");
  if (!targetEl || typeof html2pdf === "undefined") {
    alert("Pustaka PDF belum termuat.");
    return;
  }

  const opt = {
    margin: 10,
    filename: "Daftar_Jabatan_Kemhan.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
  };

  await html2pdf().set(opt).from(targetEl).save();
});

document.getElementById("btnCetakNominatif")?.addEventListener("click", () => {
  syncDomToDbPejabat();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
  document.body.classList.add("printing-nominatif-only");
  window.print();
  setTimeout(() => {
    document.body.classList.remove("printing-nominatif-only");
  }, 500);
});

// ==========================================
// MASTER PEJABAT & STAF BERJENJANG (ESELON II BARU / TERPILIH DI PALING ATAS)
// ==========================================
function renderStafBlockHtml(stafList = [], scopeType, e1Idx, e2Idx, bagIdx = -1, subIdx = -1) {
  const rowsHtml = (stafList || []).map((staf, sIdx) => `
    <tr data-staf-idx="${sIdx}">
      <td><input type="text" class="m-staf-nama" placeholder="Nama lengkap & gelar..." value="${escAttr(staf.nama || "")}" /></td>
      <td><input type="text" class="m-staf-pangkat" placeholder="Pangkat/Korps/Gol/Ruang & NIP/NRP..." value="${escAttr(staf.pangkatNrpNip || "")}" /></td>
      <td><input type="text" class="m-staf-jabatan" placeholder="Jabatan / Tugas Staf..." value="${escAttr(staf.jabatan || "Staf")}" /></td>
      <td><input type="text" class="m-staf-ket" placeholder="Unit / Keterangan..." value="${escAttr(staf.keterangan || "")}" /></td>
      <td style="text-align:center;">
        <button type="button" class="btn btn-danger btn-sm" onclick="hapusStaf('${scopeType}', ${e1Idx}, ${e2Idx}, ${bagIdx}, ${subIdx}, ${sIdx})">×</button>
      </td>
    </tr>
  `).join("");

  return `
    <div class="staf-box" data-staf-scope="${scopeType}" style="margin-top:12px;">
      <div class="section-head">
        <strong>Daftar Staf (Non-PK • Masuk Daftar Nominatif)</strong>
        <button type="button" class="btn btn-outline btn-sm" onclick="tambahStaf('${scopeType}', ${e1Idx}, ${e2Idx}, ${bagIdx}, ${subIdx})">+ Tambah Staf</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th style="width:24%;">Nama Staf</th>
              <th style="width:24%;">Pangkat/Korps/Gol/Ruang & NIP/NRP</th>
              <th style="width:24%;">Jabatan / Tugas Staf</th>
              <th style="width:22%;">Unit / Keterangan</th>
              <th style="width:6%;">Aksi</th>
            </tr>
          </thead>
          <tbody class="staf-tbody">${rowsHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}

function getStafTargetArray(scopeType, e1Idx, e2Idx, bagIdx, subIdx) {
  const e2 = dbPejabat.eselon1List?.[e1Idx]?.eselon2List?.[e2Idx];
  if (!e2) return null;
  if (scopeType === "e2") return (e2.stafList = e2.stafList || []);
  if (scopeType === "sub") {
    const sub = e2.bagianList?.[bagIdx]?.subbagList?.[subIdx];
    if (!sub) return null;
    return (sub.stafList = sub.stafList || []);
  }
  return null;
}

window.tambahStaf = (scopeType, e1Idx, e2Idx, bagIdx, subIdx) => {
  syncDomToDbPejabat();
  const arr = getStafTargetArray(scopeType, e1Idx, e2Idx, bagIdx, subIdx);
  if (!arr) return;
  arr.push({ id: "STF-" + Date.now(), nama: "", pangkatNrpNip: "", jabatan: "Staf", keterangan: "" });
  renderMasterTree();
  renderDaftarNominatifTable();
  renderRekapPejabatTable();
};

window.hapusStaf = (scopeType, e1Idx, e2Idx, bagIdx, subIdx, stafIdx) => {
  syncDomToDbPejabat();
  const arr = getStafTargetArray(scopeType, e1Idx, e2Idx, bagIdx, subIdx);
  if (!arr) return;
  arr.splice(stafIdx, 1);
  renderMasterTree();
  renderDaftarNominatifTable();
  renderRekapPejabatTable();
};

function readDirectStafRows(containerEl) {
  const box = [...containerEl.children].find(el => el.classList?.contains("staf-box"));
  if (!box) return [];
  return [...box.querySelectorAll(".staf-tbody tr")].map((tr, idx) => ({
    id: "STF-" + Date.now() + "-" + idx,
    nama: tr.querySelector(".m-staf-nama")?.value.trim() || "",
    pangkatNrpNip: tr.querySelector(".m-staf-pangkat")?.value.trim() || "",
    jabatan: tr.querySelector(".m-staf-jabatan")?.value.trim() || "Staf",
    keterangan: tr.querySelector(".m-staf-ket")?.value.trim() || ""
  })).filter(s => s.nama || s.pangkatNrpNip || s.keterangan);
}

window.pindahHalamanEselon1 = targetIdx => {
  const total = (dbPejabat.eselon1List || []).length;
  if (!total) return;
  syncDomToDbPejabat();
  activeE1Index = Math.max(0, Math.min(total - 1, Number(targetIdx)));
  activeE2Index = 0;
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
  document.getElementById("masterSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

window.pilihEselon2Aktif = targetE2Idx => {
  const e1Idx = ensureValidActiveE1Index();
  const e2List = dbPejabat.eselon1List?.[e1Idx]?.eselon2List || [];
  const idx = Number(targetE2Idx);
  if (!e2List.length || idx < 0 || idx >= e2List.length) return;
  syncDomToDbPejabat();

  if (idx > 0) {
    const [picked] = e2List.splice(idx, 1);
    e2List.unshift(picked);
  }
  activeE2Index = 0;

  renderMasterTree();
  renderDaftarNominatifTable();
  renderRekapPejabatTable();
  document.getElementById("masterSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

window.gantiSubTabMaster = tabName => {
  syncDomToDbPejabat();
  masterSubTab = tabName === "nominatif" ? "nominatif" : "struktur";
  renderMasterTree();
  renderDaftarNominatifTable();
  renderRekapPejabatTable();
};

function renderMasterTree() {
  const container = document.getElementById("masterTreeContainer");
  const isAdmin = normalizeRoleValue(currentUser?.role) === "admin";
  const e1List = dbPejabat.eselon1List || [];
  const e1Idx = ensureValidActiveE1Index();
  const e1 = e1Idx >= 0 ? e1List[e1Idx] : null;

  if (!e1) {
    container.innerHTML = `<div class="box"><p class="muted">Belum ada data Unit Eselon I.</p></div>`;
    return;
  }

  let html = "";

  html += `
    <div class="box" style="margin-bottom:14px;padding:12px 14px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;">
      <div class="section-head" style="gap:10px;flex-wrap:wrap;">
        <div>
          <strong>Halaman Eselon I (${e1Idx + 1} dari ${e1List.length}) • ${escAttr(e1.namaUnit || "Unit Eselon I")}</strong>
          <div class="muted" style="font-size:12px;">Eselon II baru atau terpilih selalu ditempatkan di bagian paling atas agar mudah diinput tanpa perlu menggulir ke bawah.</div>
        </div>
        <div class="toolbar-right" style="gap:8px;flex-wrap:wrap;align-items:center;">
          ${isAdmin ? `
            <button type="button" class="btn btn-outline btn-sm" ${e1Idx <= 0 ? "disabled" : ""} onclick="pindahHalamanEselon1(${e1Idx - 1})">← Hal Sebelumnya</button>
            <select class="btn btn-outline btn-sm" style="padding:5px 8px;" onchange="pindahHalamanEselon1(this.value)">
              ${e1List.map((item, idx) => `
                <option value="${idx}" ${idx === e1Idx ? "selected" : ""}>Hal ${idx + 1}: ${escAttr(item.namaUnit || "Unit Eselon I")}</option>
              `).join("")}
            </select>
            <button type="button" class="btn btn-outline btn-sm" ${e1Idx >= e1List.length - 1 ? "disabled" : ""} onclick="pindahHalamanEselon1(${e1Idx + 1})">Hal Berikutnya →</button>
          ` : ""}
        </div>
      </div>

      <div class="toolbar-right" style="margin-top:10px;padding-top:10px;border-top:1px solid #e2e8f0;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn ${masterSubTab === "struktur" ? "btn-primary" : "btn-outline"} btn-sm" onclick="gantiSubTabMaster('struktur')">Struktur Unit & Pejabat</button>
        <button type="button" class="btn ${masterSubTab === "nominatif" ? "btn-primary" : "btn-outline"} btn-sm" onclick="gantiSubTabMaster('nominatif')">${escAttr(getNominatifTitleText())}</button>
      </div>
    </div>
  `;

  if (masterSubTab === "nominatif") {
    const e2List = e1.eselon2List || [];
    const activeE2 = getActiveEselon2Object();
    const nomRows = collectNominatifRowsForEselon2(activeE2);
    const nomTitle = getNominatifTitleText();

    html += `
      <div class="box" style="border:2px solid #7f1d1d;border-radius:10px;padding:16px;background:#fff;">
        <div class="section-head" style="gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <h3 style="margin:0;">${escAttr(nomTitle)}</h3>
            <div class="muted" style="font-size:12px;">Menampilkan data nominatif khusus untuk unit Eselon II terpilih.</div>
          </div>
          <div class="toolbar-right" style="gap:8px;align-items:center;">
            <label style="margin:0;font-size:12px;">Pilih Eselon II:</label>
            <select class="btn btn-outline btn-sm" style="padding:5px 8px;" onchange="pilihEselon2Aktif(this.value)">
              ${e2List.map((item, idx) => `
                <option value="${idx}" ${item?.id === activeE2?.id ? "selected" : ""}>${escAttr(item.namaUnit || ("Eselon II #" + (idx + 1)))}</option>
              `).join("")}
            </select>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:50px;">No.</th>
                <th>Nama</th>
                <th>Pangkat/Korps/Gol/Ruang</th>
                <th>NIP/NRP</th>
                <th>Jabatan</th>
                <th>Unit Kerja / Ket</th>
              </tr>
            </thead>
            <tbody>
              ${nomRows.length ? nomRows.map((r, i) => `
                <tr>
                  <td style="text-align:center;">${i + 1}.</td>
                  <td>${r.nama}</td>
                  <td>${r.pangkat}</td>
                  <td>${r.nip}</td>
                  <td>${r.jabatan}</td>
                  <td>${r.unit}</td>
                </tr>
              `).join("") : `<tr><td colspan="6" style="text-align:center;color:#64748b;">Belum ada data nominatif pada ${escAttr(nomTitle)}.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.innerHTML = html;
    return;
  }

  const visibleE2s = (e1.eselon2List || [])
    .map((e2, e2Idx) => ({ e2, e2Idx }))
    .filter(item => isAdmin || item.e2.id === currentUser?.eselon2Id);

  html += `<div class="tree-eselon1" data-e1-idx="${e1Idx}" style="border:2px solid #7f1d1d;border-radius:10px;padding:16px;background:#fff;">`;

  if (isAdmin) {
    html += `
      <div class="section-head" style="padding-bottom:10px;border-bottom:1px solid #e2e8f0;margin-bottom:12px;">
        <span class="tree-badge">Halaman #${e1Idx + 1} • Unit Kerja Eselon I</span>
        <div class="toolbar-right" style="gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm" onclick="tambahEselon2(${e1Idx})">+ Tambah Unit Eselon II</button>
          ${e1List.length > 1 ? `<button type="button" class="btn btn-danger btn-sm" onclick="hapusEselon1(${e1Idx})">Hapus Eselon I Ini</button>` : ""}
        </div>
      </div>
      <div class="grid-4">
        <div>
          <label>Nama Unit Eselon I</label>
          <input type="text" class="m-e1-unit" value="${escAttr(e1.namaUnit)}" />
        </div>
        <div>
          <label>Jabatan Pimpinan Eselon I</label>
          <input type="text" class="m-e1-jabatan" value="${escAttr(e1.jabatanPimpinan)}" />
        </div>
        <div>
          <label>Nama Pejabat Eselon I</label>
          <input type="text" class="m-e1-nama" placeholder="Input nama pejabat..." value="${escAttr(e1.namaPejabat)}" />
        </div>
        <div>
          <label>Pangkat/Korps/Golongan/Ruang & NIP/NRP</label>
          <input type="text" class="m-e1-pangkat" placeholder="Pangkat/Korps/Gol/Ruang & NIP/NRP..." value="${escAttr(e1.pangkatNrpNip)}" />
        </div>
      </div>
    `;
  } else {
    html += `<div style="margin-bottom:12px;"><strong>Unit Kerja Induk: ${e1.namaUnit}</strong></div>`;
  }

  if (visibleE2s.length > 1) {
    html += `
      <div class="box" style="margin-top:14px;padding:10px 12px;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;">
        <div class="section-head" style="gap:8px;flex-wrap:wrap;">
          <strong style="color:#7f1d1d;">Esslon II: ${escAttr(visibleE2s[0]?.e2?.namaUnit || "")}</strong>
          <div class="toolbar-right" style="gap:8px;align-items:center;">
            <label style="margin:0;font-size:12px;">Tampilkan Eselon II di Atas:</label>
            <select class="btn btn-outline btn-sm" style="padding:5px 8px;" onchange="pilihEselon2Aktif(this.value)">
              ${visibleE2s.map(({ e2, e2Idx }) => `
                <option value="${e2Idx}" ${e2Idx === 0 ? "selected" : ""}>${escAttr(e2.namaUnit || ("Eselon II #" + (e2Idx + 1)))}</option>
              `).join("")}
            </select>
          </div>
        </div>
      </div>
    `;
  }

  html += `<div style="margin-top:14px;display:flex;flex-direction:column;gap:14px;">`;

  visibleE2s.forEach(({ e2, e2Idx }, orderIdx) => {
    const isTopE2 = orderIdx === 0;
    html += `
      <div class="tree-eselon2" data-e2-idx="${e2Idx}" style="margin-left:14px;padding:14px;border-left:4px solid ${isTopE2 ? "#7f1d1d" : "#94a3b8"};border-top:1px solid #e2e8f0;border-right:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;border-radius:8px;background:${isTopE2 ? "#ffffff" : "#fcfcfd"};">
        <div class="section-head" style="margin-bottom:10px;gap:8px;flex-wrap:wrap;">
          <span class="tree-badge e2">Jenjang Eselon II #${orderIdx + 1} • ${e2.namaUnit || "Unit Eselon II"}</span>
          <div class="toolbar-right" style="gap:8px;flex-wrap:wrap;">
            ${!isTopE2 ? `<button type="button" class="btn btn-outline btn-sm" onclick="pilihEselon2Aktif(${e2Idx})">Naikkan ke Atas</button>` : ""}
            <button type="button" class="btn btn-outline btn-sm" onclick="pilihEselon2Aktif(${e2Idx}); gantiSubTabMaster('nominatif');">Lihat Daftar Nominatif</button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="tambahBagian(${e1Idx}, ${e2Idx})">+ Tambah Bagian / Bidang (Eselon III)</button>
            ${isAdmin && e1.eselon2List.length > 1 ? `<button type="button" class="btn btn-danger btn-sm" onclick="hapusEselon2(${e1Idx}, ${e2Idx})">Hapus Eselon II</button>` : ""}
          </div>
        </div>

        <div class="grid-4">
          <div>
            <label>Nama Unit Eselon II</label>
            <input type="text" class="m-e2-unit" value="${escAttr(e2.namaUnit)}" />
          </div>
          <div>
            <label>Jabatan Pimpinan Eselon II</label>
            <input type="text" class="m-e2-jabatan" value="${escAttr(e2.jabatanPimpinan)}" />
          </div>
          <div>
            <label>Nama Pimpinan Eselon II</label>
            <input type="text" class="m-e2-nama" placeholder="Input nama pimpinan..." value="${escAttr(e2.namaPejabat)}" />
          </div>
          <div>
            <label>Pangkat/Korps/Golongan/Ruang & NIP/NRP</label>
            <input type="text" class="m-e2-pangkat" placeholder="Pangkat/Korps/Gol/Ruang & NIP/NRP..." value="${escAttr(e2.pangkatNrpNip)}" />
          </div>
        </div>

        ${renderStafBlockHtml(e2.stafList, "e2", e1Idx, e2Idx)}

        <div style="margin-top:14px;display:flex;flex-direction:column;gap:12px;">
    `;

    (e2.bagianList || []).forEach((bag, bagIdx) => {
      html += `
        <div class="tree-bagian" data-bag-idx="${bagIdx}" style="margin-left:16px;padding:12px;border-left:3px solid #991b1b;border-top:1px solid #e5e7eb;border-right:1px solid #e5e7eb;border-bottom:1px solid #e5e7eb;border-radius:6px;background:#ffffff;">
          <div class="section-head" style="margin-bottom:8px;">
            <span class="tree-badge bag">Jenjang Eselon III (Bagian/Bidang) #${bagIdx + 1}</span>
            <div class="toolbar-right">
              <button type="button" class="btn btn-primary btn-sm" onclick="tambahSubbag(${e1Idx}, ${e2Idx}, ${bagIdx})">+ Tambah Sub Bagian (Eselon IV)</button>
              ${e2.bagianList.length > 1 ? `<button type="button" class="btn btn-danger btn-sm" onclick="hapusBagian(${e1Idx}, ${e2Idx}, ${bagIdx})">Hapus Bagian</button>` : ""}
            </div>
          </div>

          <div class="grid-4">
            <div>
              <label>Nama Bagian / Bidang</label>
              <input type="text" class="m-bag-nama" value="${escAttr(bag.namaBagian)}" />
            </div>
            <div>
              <label>Jabatan Kepala Bagian</label>
              <input type="text" class="m-bag-jabatan" value="${escAttr(bag.jabatanKabag)}" />
            </div>
            <div>
              <label>Nama Kepala Bagian</label>
              <input type="text" class="m-bag-nama-pejabat" placeholder="Input nama pejabat..." value="${escAttr(bag.namaKabag)}" />
            </div>
            <div>
              <label>Pangkat/Korps/Golongan/Ruang & NIP/NRP</label>
              <input type="text" class="m-bag-pangkat" placeholder="Pangkat/Korps/Gol/Ruang & NIP/NRP..." value="${escAttr(bag.pangkatKabag)}" />
            </div>
          </div>

          <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px;">
            ${(bag.subbagList || []).map((sub, subIdx) => `
              <div class="box subbag-block" data-sub-idx="${subIdx}" style="margin-left:16px;padding:10px 12px;border-left:3px solid #b45309;background:#fffbeb;">
                <div class="section-head" style="margin-bottom:8px;">
                  <strong>Jenjang Eselon IV (Sub Bagian) #${subIdx + 1}</strong>
                  ${bag.subbagList.length > 1 ? `<button type="button" class="btn btn-danger btn-sm" onclick="hapusSubbag(${e1Idx}, ${e2Idx}, ${bagIdx}, ${subIdx})">Hapus Sub Bagian</button>` : ""}
                </div>
                <div class="grid-4">
                  <div>
                    <label>Nama Sub Bagian (Eselon IV)</label>
                    <input type="text" class="m-sub-nama" value="${escAttr(sub.namaSubbag)}" />
                  </div>
                  <div>
                    <label>Jabatan Lengkap (Untuk Judul & TTD)</label>
                    <input type="text" class="m-sub-jabatan" value="${escAttr(sub.jabatanKasubbag)}" />
                  </div>
                  <div>
                    <label>Nama Pejabat Kasubbag</label>
                    <input type="text" class="m-sub-pejabat" placeholder="Input nama pejabat..." value="${escAttr(sub.namaPejabat)}" />
                  </div>
                  <div>
                    <label>Pangkat/Korps/Golongan/Ruang & NIP/NRP</label>
                    <input type="text" class="m-sub-pangkat" placeholder="Pangkat/Korps/Gol/Ruang & NIP/NRP..." value="${escAttr(sub.pangkatNrpNip)}" />
                  </div>
                </div>
                ${renderStafBlockHtml(sub.stafList, "sub", e1Idx, e2Idx, bagIdx, subIdx)}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    });

    html += `
        </div>
      </div>
    `;
  });

  html += `</div></div>`;
  container.innerHTML = html;
}

function syncDomToDbPejabat() {
  const isAdmin = normalizeRoleValue(currentUser?.role) === "admin";
  const e1Cards = [...document.querySelectorAll(".tree-eselon1")];

  e1Cards.forEach(e1Card => {
    const e1Idx = Number(e1Card.dataset.e1Idx);
    const e1 = dbPejabat.eselon1List[e1Idx];
    if (!e1) return;

    if (isAdmin && e1Card.querySelector(".m-e1-unit")) {
      e1.namaUnit = e1Card.querySelector(".m-e1-unit").value.trim();
      e1.jabatanPimpinan = e1Card.querySelector(".m-e1-jabatan").value.trim();
      e1.namaPejabat = e1Card.querySelector(".m-e1-nama").value.trim();
      e1.pangkatNrpNip = e1Card.querySelector(".m-e1-pangkat").value.trim();
    }

    const e2Cards = [...e1Card.querySelectorAll(".tree-eselon2")];
    e2Cards.forEach(e2Card => {
      const e2Idx = Number(e2Card.dataset.e2Idx);
      const e2 = e1.eselon2List[e2Idx];
      if (!e2) return;

      e2.namaUnit = e2Card.querySelector(".m-e2-unit").value.trim();
      e2.jabatanPimpinan = e2Card.querySelector(".m-e2-jabatan").value.trim();
      e2.namaPejabat = e2Card.querySelector(".m-e2-nama").value.trim();
      e2.pangkatNrpNip = e2Card.querySelector(".m-e2-pangkat").value.trim();
      e2.stafList = readDirectStafRows(e2Card);

      const bagCards = [...e2Card.querySelectorAll(".tree-bagian")];
      e2.bagianList = bagCards.map((bagCard, bagIdx) => {
        const oldBag = (e2.bagianList || [])[bagIdx] || {};
        const subBlocks = [...bagCard.querySelectorAll(".subbag-block")];

        return {
          id: oldBag.id || ("BAG-" + Date.now() + "-" + bagIdx),
          namaBagian: bagCard.querySelector(".m-bag-nama").value.trim(),
          jabatanKabag: bagCard.querySelector(".m-bag-jabatan").value.trim(),
          namaKabag: bagCard.querySelector(".m-bag-nama-pejabat").value.trim(),
          pangkatKabag: bagCard.querySelector(".m-bag-pangkat").value.trim(),
          stafList: [],
          subbagList: subBlocks.map((subCard, subIdx) => {
            const oldSub = (oldBag.subbagList || [])[subIdx] || {};
            return {
              id: oldSub.id || ("SUB-" + Date.now() + "-" + subIdx),
              namaSubbag: subCard.querySelector(".m-sub-nama").value.trim(),
              jabatanKasubbag: subCard.querySelector(".m-sub-jabatan").value.trim(),
              namaPejabat: subCard.querySelector(".m-sub-pejabat").value.trim(),
              pangkatNrpNip: subCard.querySelector(".m-sub-pangkat").value.trim(),
              stafList: readDirectStafRows(subCard)
            };
          })
        };
      });
    });
  });
}

window.tambahEselon1 = () => {
  if (normalizeRoleValue(currentUser?.role) !== "admin") return;
  syncDomToDbPejabat();
  dbPejabat.eselon1List.push({
    id: "E1-" + Date.now(),
    namaUnit: "Unit Eselon I Baru (Contoh: Ditjen Strahan Kemhan)",
    jabatanPimpinan: "Direktur Jenderal",
    namaPejabat: "",
    pangkatNrpNip: "",
    atasanJabatan: "Menteri Pertahanan Republik Indonesia",
    atasanNama: "",
    atasanPangkat: "",
    stafList: [],
    eselon2List: [
      {
        id: "E2-" + Date.now(),
        namaUnit: "Direktorat / Biro Baru",
        jabatanPimpinan: "Direktur / Kepala Biro",
        namaPejabat: "",
        pangkatNrpNip: "",
        stafList: [],
        bagianList: [
          {
            id: "BAG-" + Date.now(),
            namaBagian: "Subdirektorat / Bagian 1",
            jabatanKabag: "Kasubdit / Kabag 1",
            namaKabag: "",
            pangkatKabag: "",
            stafList: [],
            subbagList: [
              {
                id: "SUB-" + Date.now(),
                namaSubbag: "Seksi / Subbagian 1",
                jabatanKasubbag: "Kasi / Kasubbag 1",
                namaPejabat: "",
                pangkatNrpNip: "",
                stafList: []
              }
            ]
          }
        ]
      }
    ]
  });
  activeE1Index = dbPejabat.eselon1List.length - 1;
  activeE2Index = 0;
  masterSubTab = "struktur";
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
  document.getElementById("masterSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

document.getElementById("btnTambahEselon1")?.addEventListener("click", () => {
  window.tambahEselon1();
});

window.hapusEselon1 = e1Idx => {
  if (!confirm("Hapus unit Eselon I ini beserta seluruh Eselon II, III, IV, dan Staf di dalamnya?")) return;
  syncDomToDbPejabat();
  dbPejabat.eselon1List.splice(e1Idx, 1);
  if (!dbPejabat.eselon1List.length) {
    dbPejabat = normalizePejabatDb(structuredClone(DEFAULT_DB_PEJABAT));
  }
  activeE1Index = Math.max(0, Math.min(activeE1Index, dbPejabat.eselon1List.length - 1));
  activeE2Index = 0;
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
};

window.tambahEselon2 = e1Idx => {
  if (normalizeRoleValue(currentUser?.role) !== "admin") return;
  syncDomToDbPejabat();
  const targetE1 = dbPejabat.eselon1List?.[e1Idx];
  if (!targetE1) return;
  targetE1.eselon2List = targetE1.eselon2List || [];

  targetE1.eselon2List.unshift({
    id: "E2-" + Date.now(),
    namaUnit: "Biro / Pusat / Direktorat Baru",
    jabatanPimpinan: "Kepala Biro / Pusat / Direktur",
    namaPejabat: "",
    pangkatNrpNip: "",
    stafList: [],
    bagianList: [
      {
        id: "BAG-" + Date.now(),
        namaBagian: "Bagian / Bidang 1",
        jabatanKabag: "Kepala Bagian / Bidang 1",
        namaKabag: "",
        pangkatKabag: "",
        stafList: [],
        subbagList: [
          {
            id: "SUB-" + Date.now(),
            namaSubbag: "Subbagian / Subbidang 1",
            jabatanKasubbag: "Kasubbag / Kasubbid 1",
            namaPejabat: "",
            pangkatNrpNip: "",
            stafList: []
          }
        ]
      }
    ]
  });

  activeE2Index = 0;
  masterSubTab = "struktur";
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
  document.getElementById("masterSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

window.hapusEselon2 = (e1Idx, e2Idx) => {
  if (!confirm("Hapus unit Eselon II ini?")) return;
  syncDomToDbPejabat();
  const e2List = dbPejabat.eselon1List?.[e1Idx]?.eselon2List;
  if (!e2List) return;
  e2List.splice(e2Idx, 1);
  activeE2Index = 0;
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
};

window.tambahBagian = (e1Idx, e2Idx) => {
  syncDomToDbPejabat();
  dbPejabat.eselon1List[e1Idx].eselon2List[e2Idx].bagianList.push({
    id: "BAG-" + Date.now(),
    namaBagian: "Bagian / Bidang Baru",
    jabatanKabag: "Kepala Bagian / Bidang Baru",
    namaKabag: "",
    pangkatKabag: "",
    stafList: [],
    subbagList: [
      {
        id: "SUB-" + Date.now(),
        namaSubbag: "Subbagian 1",
        jabatanKasubbag: "Kepala Subbagian 1",
        namaPejabat: "",
        pangkatNrpNip: "",
        stafList: []
      }
    ]
  });
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
};

window.hapusBagian = (e1Idx, e2Idx, bagIdx) => {
  if (!confirm("Hapus Bagian / Bidang ini?")) return;
  syncDomToDbPejabat();
  dbPejabat.eselon1List[e1Idx].eselon2List[e2Idx].bagianList.splice(bagIdx, 1);
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
};

window.tambahSubbag = (e1Idx, e2Idx, bagIdx) => {
  syncDomToDbPejabat();
  const bag = dbPejabat.eselon1List[e1Idx].eselon2List[e2Idx].bagianList[bagIdx];
  bag.subbagList.push({
    id: "SUB-" + Date.now(),
    namaSubbag: "Subbagian Baru",
    jabatanKasubbag: `Kasubbag Baru ${bag.namaBagian}`,
    namaPejabat: "",
    pangkatNrpNip: "",
    stafList: []
  });
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
};

window.hapusSubbag = (e1Idx, e2Idx, bagIdx, subIdx) => {
  syncDomToDbPejabat();
  const list = dbPejabat.eselon1List[e1Idx].eselon2List[e2Idx].bagianList[bagIdx].subbagList;
  if (list.length <= 1) {
    alert("Setiap Bagian minimal memiliki 1 Sub Bagian.");
    return;
  }
  list.splice(subIdx, 1);
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
};

async function handleSimpanMaster() {
  syncDomToDbPejabat();
  localStorage.setItem(DB_PEJABAT_STORAGE_KEY, JSON.stringify(dbPejabat));
  refreshUnitDropdowns();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();

  const gasUrl = getGasUrl();
  if (gasUrl) {
    try {
      await fetch(gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "saveMasterPejabat", payload: dbPejabat })
      });
    } catch (err) {
      console.warn("Gagal sinkron Master Pejabat & Staf ke Google Sheets:", err);
    }
  }
  alert("Database Pejabat, Staf & Struktur Unit Kerja berhasil disimpan!");
}

document.getElementById("btnSimpanMaster").addEventListener("click", handleSimpanMaster);
document.getElementById("btnSimpanMasterBottom").addEventListener("click", handleSimpanMaster);

document.getElementById("btnResetMaster").addEventListener("click", () => {
  if (normalizeRoleValue(currentUser?.role) !== "admin") return;
  if (!confirm("Kembalikan struktur Eselon I, II, III, dan IV ke bawaan awal?")) return;
  dbPejabat = normalizePejabatDb(structuredClone(DEFAULT_DB_PEJABAT));
  activeE1Index = 0;
  activeE2Index = 0;
  masterSubTab = "struktur";
  localStorage.setItem(DB_PEJABAT_STORAGE_KEY, JSON.stringify(dbPejabat));
  renderMasterTree();
  renderRekapPejabatTable();
  renderDaftarNominatifTable();
  refreshUnitDropdowns();
});

// ==========================================
// MANAJEMEN AKUN PENGGUNA (KHUSUS ADMINISTRATOR)
// ==========================================
function getAllEselon2Options() {
  const opts = [];
  (dbPejabat.eselon1List || []).forEach(e1 => {
    (e1.eselon2List || []).forEach(e2 => {
      opts.push({ id: e2.id, label: `${e2.namaUnit} (${e1.namaUnit})` });
    });
  });
  return opts;
}

window.toggleLihatPasswordAkun = idx => {
  const targetUser = usersList[idx];
  if (!targetUser || !canViewPasswordForRow(targetUser)) return;

  const row = document.querySelector(`#usersTableBody tr[data-idx="${idx}"]`);
  const inp = row?.querySelector(".u-password");
  const btn = row?.querySelector(".btn-toggle-pass");
  if (!inp || !btn) return;

  const isHidden = inp.type === "password";
  inp.type = isHidden ? "text" : "password";
  btn.textContent = isHidden ? "Sembunyikan" : "Lihat";
};

function renderUsersTable() {
  const tbody = document.getElementById("usersTableBody");
  const e2Opts = getAllEselon2Options();

  tbody.innerHTML = usersList.map((u, idx) => {
    const canSeeThisPass = canViewPasswordForRow(u);
    const isAdminRow = isProtectedAdminAccount(u);
    const displayedPassValue = canSeeThisPass ? escAttr(u.password) : MASKED_PASS_PLACEHOLDER;

    return `
      <tr data-idx="${idx}">
        <td><input type="text" class="u-username" value="${escAttr(u.username)}" ${isAdminRow ? "readonly" : ""} /></td>
        <td>
          <div style="display:flex;gap:6px;align-items:center;">
            <input type="password" class="u-password" value="${displayedPassValue}" ${!canSeeThisPass ? "readonly" : ""} autocomplete="off" />
            ${canSeeThisPass ? `<button type="button" class="btn btn-outline btn-sm btn-toggle-pass" onclick="toggleLihatPasswordAkun(${idx})">Lihat</button>` : ""}
          </div>
        </td>
        <td><input type="text" class="u-nama" value="${escAttr(u.namaTampilan)}" ${isAdminRow && !canSeeThisPass ? "readonly" : ""} /></td>
        <td><input type="email" class="u-email" placeholder="nama@kemhan.go.id" value="${escAttr(u.email || "")}" ${isAdminRow && !canSeeThisPass ? "readonly" : ""} /></td>
        <td>
          <select class="u-role" ${isAdminRow ? "disabled" : ""}>
            <option value="admin" ${normalizeRoleValue(u.role) === "admin" ? "selected" : ""}>Administrator (Semua)</option>
            <option value="satker" ${normalizeRoleValue(u.role) !== "admin" ? "selected" : ""}>Admin Satker (Per Unit)</option>
          </select>
        </td>
        <td>
          <select class="u-e2" ${isAdminRow ? "disabled" : ""}>
            <option value="">-- Semua Unit (Khusus Administrator) --</option>
            ${e2Opts.map(o => `<option value="${o.id}" ${u.eselon2Id === o.id ? "selected" : ""}>${o.label}</option>`).join("")}
          </select>
        </td>
        <td style="text-align:center;">
          ${!isAdminRow ? `<button type="button" class="btn btn-danger btn-sm" onclick="hapusUser(${idx})">×</button>` : "-"}
        </td>
      </tr>
    `;
  }).join("");
}

document.getElementById("btnTambahUser").addEventListener("click", () => {
  const e2Opts = getAllEselon2Options();
  usersList.push({
    id: "USR-" + Date.now(),
    username: "satker" + (usersList.length + 1),
    password: "kemhan2027",
    namaTampilan: "Admin Satker Baru",
    email: "",
    role: "satker",
    eselon2Id: e2Opts[0]?.id || ""
  });
  renderUsersTable();
});

window.hapusUser = idx => {
  const target = usersList[idx];
  if (isProtectedAdminAccount(target)) return;
  if (!confirm("Hapus akun pengguna ini?")) return;
  usersList.splice(idx, 1);
  renderUsersTable();
};

document.getElementById("btnSimpanUsers").addEventListener("click", async () => {
  const rows = [...document.querySelectorAll("#usersTableBody tr")];
  usersList = normalizeUsers(rows.map((tr, i) => {
    const existingUser = usersList[i] || {};
    const isAdminRow = isProtectedAdminAccount(existingUser);
    const canEditThisPass = canViewPasswordForRow(existingUser);
    const rawInputPass = tr.querySelector(".u-password").value.trim();
    const finalPass = (!canEditThisPass || rawInputPass === MASKED_PASS_PLACEHOLDER)
      ? (existingUser.password || "")
      : rawInputPass;

    const roleSelectEl = tr.querySelector(".u-role");
    const selectedRole = isAdminRow
      ? "admin"
      : normalizeRoleValue(roleSelectEl ? roleSelectEl.value : existingUser.role);

    return {
      id: existingUser.id || ("USR-" + Date.now() + "-" + i),
      username: tr.querySelector(".u-username").value.trim(),
      password: finalPass,
      namaTampilan: tr.querySelector(".u-nama").value.trim(),
      email: tr.querySelector(".u-email").value.trim(),
      role: selectedRole,
      eselon2Id: tr.querySelector(".u-e2").value
    };
  }).filter(u => u.username && u.password));

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(usersList));

  if (currentUser) {
    initAppAfterLogin();
    if (normalizeRoleValue(currentUser.role) === "admin") {
      renderUsersTable();
    }
  }

  const gasUrl = getGasUrl();
  if (gasUrl) {
    try {
      const res = await fetch(gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "saveUsers", payload: usersList })
      });
      const json = await res.json();
      if (json.status !== "ok") throw new Error("Respons server tidak valid");
    } catch (err) {
      alert("Tersimpan di browser, tetapi GAGAL masuk ke Spreadsheet: " + err.message);
      return;
    }
  }
  alert("Daftar akun pengguna, email & hak akses berhasil disimpan.");
});

// ==========================================
// ARSIP & GOOGLE SHEETS
// ==========================================
async function saveToArsip(doc) {
  arsipList.unshift(doc);
  localStorage.setItem(ARSIP_STORAGE_KEY, JSON.stringify(arsipList));
  updateArsipCounter();

  const gasUrl = getGasUrl();
  if (gasUrl) {
    try {
      await fetch(gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "savePK", payload: doc })
      });
    } catch (err) {
      console.warn("Gagal sinkron ke Google Sheets:", err);
    }
  }
}

function renderArsipTable() {
  const tbody = document.getElementById("arsipTableBody");
  const visibleDocs = getVisibleArsip();

  if (!visibleDocs.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#64748b;">Belum ada arsip Perjanjian Kinerja untuk unit kerja ini.</td></tr>`;
    return;
  }

  tbody.innerHTML = visibleDocs.map(doc => {
    const realIdx = arsipList.findIndex(x => x.id === doc.id);
    return `
      <tr>
        <td>${doc.createdAt || "-"}</td>
        <td>${doc.tahun}</td>
        <td><strong>${doc.eselon2 || doc.eselon1 || ""}</strong><br><small>${doc.subbag || ""}</small></td>
        <td>${doc.pihakPertama?.nama || "-"}</td>
        <td>${doc.pihakKedua?.nama || "-"}</td>
        <td>${formatRp(doc.totalAnggaran)}</td>
        <td>
          <div class="toolbar-right">
            <button type="button" class="btn btn-primary btn-sm" onclick="bukaArsip(${realIdx})">Buka / Cetak</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="editArsip(${realIdx})">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="hapusArsip(${realIdx})">Hapus</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

window.bukaArsip = idx => renderPerjanjianKinerja(arsipList[idx]);
window.editArsip = idx => {
  populateFormFromData(arsipList[idx]);
  showView("form");
};
window.hapusArsip = async idx => {
  if (!confirm("Hapus arsip ini dari penyimpanan browser dan cloud?")) return;
  const deletedDoc = arsipList[idx];
  arsipList.splice(idx, 1);
  localStorage.setItem(ARSIP_STORAGE_KEY, JSON.stringify(arsipList));
  updateArsipCounter();
  renderArsipTable();

  const gasUrl = getGasUrl();
  if (gasUrl && deletedDoc?.id) {
    try {
      await fetch(gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "deletePK", payload: { id: deletedDoc.id } })
      });
    } catch (err) {
      console.warn("Gagal hapus arsip di Google Sheets:", err);
    }
  }
};

document.getElementById("pkForm").addEventListener("submit", async e => {
  e.preventDefault();
  const doc = collectFormData();
  await saveToArsip(doc);
  renderPerjanjianKinerja(doc);
});

document.getElementById("btnTambahSasaran").addEventListener("click", () => {
  addSasaranBlock();
  syncRingkasanKegiatanTableFromSasaran();
});
document.getElementById("btnEditKembali").addEventListener("click", () => showView("form"));
document.getElementById("btnKeForm").addEventListener("click", () => showView("form"));
document.getElementById("btnKeMaster").addEventListener("click", () => showView("master"));
document.getElementById("btnKeArsip").addEventListener("click", () => showView("arsip"));
document.getElementById("btnKeUsers").addEventListener("click", () => showView("users"));
document.getElementById("btnKeHasil").addEventListener("click", () => {
  if (currentActiveDoc) renderPerjanjianKinerja(currentActiveDoc);
  else renderPerjanjianKinerja(collectFormData());
});

document.getElementById("btnKosongkan").addEventListener("click", () => {
  sasaranContainer.innerHTML = "";
  addSasaranBlock();
  syncRingkasanKegiatanTableFromSasaran();
});

document.getElementById("btnIsiContoh").addEventListener("click", () => {
  document.getElementById("tahunAnggaran").value = "2027";
  document.getElementById("lampiranSisipan").value = "I";
  document.getElementById("lampiranTahun").value = "2027";
  document.getElementById("tempatTanggal").value = "Jakarta, Januari 2027";

  sasaranContainer.innerHTML = "";
  addSasaranBlock({
    namaKegiatan: "Hubungan Lembaga Pemerintah",
    sasaran: "Terlaksananya Pembinaan Hubungan Kemitraan Dengan Lembaga Pemerintah Yang Sinergis Untuk Mendukung Program Kemhan",
    indikatorList: [
      {
        indikator: "Jumlah Kegiatan Kemitraan Dengan Lembaga Pemerintah Yang Terlaksana",
        target: "12",
        outputList: [
          {
            uraian: "Kolaborasi dan Kemitraan Kementerian dan Lembaga",
            targetJumlah: "12",
            targetPersen: "100%",
            satuanVolume: "Laporan",
            anggaran: 53340000
          },
          {
            uraian: "Anugerah Media Humas",
            targetJumlah: "1",
            targetPersen: "100%",
            satuanVolume: "Laporan",
            anggaran: 85000000
          }
        ]
      }
    ]
  });
  syncRingkasanKegiatanTableFromSasaran();
});

document.getElementById("gasUrlInput").value = getGasUrl();
document.getElementById("btnSimpanGasUrl").addEventListener("click", () => {
  localStorage.setItem(GAS_URL_STORAGE_KEY, document.getElementById("gasUrlInput").value.trim());
  alert("URL Google Apps Script tersimpan.");
});

document.getElementById("btnTarikArsipGas").addEventListener("click", async () => {
  const gasUrl = getGasUrl();
  if (!gasUrl) return alert("Isi URL Google Apps Script terlebih dahulu.");
  try {
    const res = await fetch(gasUrl + "?action=syncAll");
    const json = await res.json();
    if (json.status === "ok") {
      if (Array.isArray(json.arsip)) {
        arsipList = json.arsip;
        localStorage.setItem(ARSIP_STORAGE_KEY, JSON.stringify(arsipList));
      }
      if (json.masterPejabat && Array.isArray(json.masterPejabat.eselon1List)) {
        dbPejabat = normalizePejabatDb(json.masterPejabat);
        localStorage.setItem(DB_PEJABAT_STORAGE_KEY, JSON.stringify(dbPejabat));
        ensureValidActiveE1Index();
        if (!masterSection.classList.contains("hidden")) {
          renderMasterTree();
          renderRekapPejabatTable();
          renderDaftarNominatifTable();
        }
      }
      if (Array.isArray(json.users) && json.users.length) {
        usersList = normalizeUsers(json.users);
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(usersList));
      }
      if (currentUser) {
        initAppAfterLogin();
      }
      refreshUnitDropdowns();
      updateArsipCounter();
      renderArsipTable();
      alert("Data Arsip, Master Pejabat & Staf, dan Akun berhasil disinkronkan dari Google Sheets.");
    }
  } catch (err) {
    alert("Gagal menarik data dari Google Sheets: " + err.message);
  }
});

// ==========================================
// SINKRONISASI CLOUD OTOMATIS SAAT HALAMAN DIBUKA
// ==========================================
async function syncFromCloudOnLoad() {
  const gasUrl = getGasUrl();
  if (!gasUrl) return;
  try {
    const res = await fetch(gasUrl + "?action=syncAll");
    const json = await res.json();
    if (json.status === "ok") {
      if (Array.isArray(json.users) && json.users.length) {
        usersList = normalizeUsers(json.users);
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(usersList));
      }
      if (json.masterPejabat && Array.isArray(json.masterPejabat.eselon1List)) {
        dbPejabat = normalizePejabatDb(json.masterPejabat);
        localStorage.setItem(DB_PEJABAT_STORAGE_KEY, JSON.stringify(dbPejabat));
        ensureValidActiveE1Index();
        if (!masterSection.classList.contains("hidden")) {
          renderMasterTree();
          renderRekapPejabatTable();
          renderDaftarNominatifTable();
        }
      }
      if (Array.isArray(json.arsip)) {
        arsipList = json.arsip;
        localStorage.setItem(ARSIP_STORAGE_KEY, JSON.stringify(arsipList));
      }
      if (currentUser) {
        initAppAfterLogin();
        refreshUnitDropdowns();
        updateArsipCounter();
      }
    }
  } catch (err) {
    console.warn("Sinkronisasi awal dilewati (offline/CORS):", err);
  }
}

addSasaranBlock();
syncRingkasanKegiatanTableFromSasaran();
if (currentUser) {
  initAppAfterLogin();
}
syncFromCloudOnLoad();
