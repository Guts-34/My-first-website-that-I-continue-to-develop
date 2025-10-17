// === Toggle sistemi (Sign In / Sign Up geçişleri) ===
const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

if (registerBtn && loginBtn && container) {
  registerBtn.addEventListener('click', () => container.classList.add("active"));
  loginBtn.addEventListener('click', () => container.classList.remove("active"));
}


// === SIGN UP (hesap oluşturma) ===
const signupForm = document.querySelector('.sign-up form');

if (signupForm) {
  let signupErrorEl = document.createElement("div");
  signupErrorEl.className = "login-error";
  signupErrorEl.style.display = "none";
  signupForm.appendChild(signupErrorEl);

  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = signupForm.querySelector('input[type="text"]').value.trim();
    const email = signupForm.querySelector('input[type="email"]').value.trim();
    const password = signupForm.querySelector('input[type="password"]').value.trim();

    if (!email || !password) {
      showFormError(signupErrorEl, "Lütfen e-posta ve şifre girin!");
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const exists = users.some(u => u.email === email);

    if (exists) {
      showFormError(signupErrorEl, "Bu e-posta ile zaten kayıt var!");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));

    showSuccess("Hesap oluşturuldu! Şimdi giriş yapabilirsin.");
    signupForm.reset();
    container.classList.remove("active");
  });
}


// === SIGN IN (giriş yapma) ===
const signinForm = document.querySelector('.sign-in form');

if (signinForm) {
  let signinErrorEl = document.createElement("div");
  signinErrorEl.className = "login-error";
  signinErrorEl.style.display = "none";
  signinForm.appendChild(signinErrorEl);

  signinForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = signinForm.querySelector('input[type="email"]').value.trim();
    const password = signinForm.querySelector('input[type="password"]').value.trim();

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      sessionStorage.setItem("loggedIn", "true");
      sessionStorage.setItem("currentUser", JSON.stringify(user));
      // ✅ Girişten sonra ana sayfaya yönlendir
      window.location.href = "index.html";
    } else {
      showFormError(signinErrorEl, "E-posta veya şifre hatalı!");
    }
  });
}


// === Ortak hata animasyonu ===
function showFormError(el, message) {
  el.textContent = message;
  el.style.display = "flex";
  el.classList.remove("show");
  void el.offsetWidth;
  el.classList.add("show");

  clearTimeout(el._hideTimer);
  el._hideTimer = setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => (el.style.display = "none"), 400);
  }, 3000);
}


// === Başarı kutusu (yeşil) ===
function showSuccess(message) {
  const box = document.createElement("div");
  box.className = "login-success";
  box.textContent = message;
  document.body.appendChild(box);
  setTimeout(() => box.classList.add("show"), 50);

  setTimeout(() => {
    box.classList.remove("show");
    setTimeout(() => box.remove(), 400);
  }, 3000);
}


// === Sayfa koruması + Navbar kontrolü ===
document.addEventListener("DOMContentLoaded", () => {
  const protectedPages = ["about.html", "service.html"];
  const currentPage = window.location.pathname.split("/").pop();

  // 🔒 Login yoksa korumalı sayfalara erişimi engelle
  if (protectedPages.includes(currentPage)) {
    if (sessionStorage.getItem("loggedIn") !== "true") {
      window.location.href = "index.html"; // login.html değil, ana sayfa
    }
  }

  // 🔹 Navbar Logout görünürlüğü
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    if (sessionStorage.getItem("loggedIn") === "true") {
      logoutBtn.style.display = "inline-block";
    } else {
      logoutBtn.style.display = "none";
    }
  }

  // 🔹 Navbar Sign In görünürlüğü
  const signinNav = document.getElementById("signinBtnNav");
  if (signinNav) {
    if (sessionStorage.getItem("loggedIn") === "true") {
      signinNav.style.display = "none";
    } else {
      signinNav.style.display = "inline-block";
    }
  }
});


// === Logout fonksiyonu ===
function logout() {
  sessionStorage.removeItem("loggedIn");
  sessionStorage.removeItem("currentUser");
  // 🔥 Hangi sayfada olursan ol -> ana sayfaya (index.html)
  window.location.href = "index.html";
}


// === Şifre göster/gizle ===
document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".toggle-password");

  toggles.forEach(icon => {
    icon.addEventListener("click", () => {
      const input = icon.previousElementSibling;
      const type = input.getAttribute("type") === "password" ? "text" : "password";
      input.setAttribute("type", type);

      if (type === "text") {
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
      } else {
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
      }
    });
  });
});
