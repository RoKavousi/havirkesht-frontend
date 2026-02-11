// ================= LOGIN =================
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
  loginBtn.onclick = function () {
    const u = document.getElementById("username").value.trim();
    const p = document.getElementById("password").value.trim();

    if (!u || !p) {
      alert("نام کاربری و رمز عبور را وارد کنید");
      return;
    }

    localStorage.setItem("auth", "true");
    location.href = "pages/dashboard.html";
  };
}

// ================= GUARD =================
if (location.pathname.includes("dashboard")) {
  if (!localStorage.getItem("auth")) {
    location.href = "../index.html";
  }
}

// ================= LOGOUT =================
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.onclick = function () {
    localStorage.removeItem("auth");
    location.href = "../index.html";
  };
}

// ================= PAGES =================
const pages = document.querySelectorAll(".page");
const menuBtns = document.querySelectorAll(".sidebar button");

menuBtns.forEach(btn => {
  btn.onclick = function () {
    const id = btn.dataset.page;
    pages.forEach(p => p.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
  };
});

// ================= PROVINCES =================
let provinces = [];

const addProvinceBtn = document.getElementById("addProvinceBtn");

if (addProvinceBtn) {
  addProvinceBtn.onclick = function () {
    const input = document.getElementById("provinceName");
    if (!input.value.trim()) return;

    provinces.push(input.value.trim());
    input.value = "";
    renderProvinces();
  };
}

function renderProvinces() {
  const table = document.getElementById("provinceTable");
  if (!table) return;

  table.innerHTML = "";

  provinces.forEach((p, i) => {
    table.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${p}</td>
        <td><button onclick="deleteProvince(${i})">حذف</button></td>
      </tr>
    `;
  });
}

function deleteProvince(i) {
  provinces.splice(i, 1);
  renderProvinces();
}

// ================= CONTRACTS =================
let contracts = [];

function addContract() {
  const f = document.getElementById("farmer");
  const v = document.getElementById("village");
  const a = document.getElementById("area");

  if (!f || !v || !a || !f.value || !v.value || !a.value) return;

  contracts.push({
    farmer: f.value,
    village: v.value,
    area: a.value
  });

  f.value = v.value = a.value = "";
  renderContracts();
}

function renderContracts() {
  const table = document.getElementById("contractTable");
  if (!table) return;

  table.innerHTML = "";

  contracts.forEach((c, i) => {
    table.innerHTML += `
      <tr>
        <td>${c.farmer}</td>
        <td>${c.village}</td>
        <td>${c.area}</td>
        <td><button onclick="deleteContract(${i})">حذف</button></td>
      </tr>
    `;
  });
}

function deleteContract(i) {
  contracts.splice(i, 1);
  renderContracts();
}
