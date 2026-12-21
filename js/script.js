/* ==========================================================
   CyberSec Andijon 2027 — konferensiya sahifasi skripti
   Muallif: Isaqov Azizbek (AX-301)
   Asosiy vazifa: tadbirgacha qolgan vaqtni ko'rsatuvchi
   teskari hisoblagich (setInterval).
   ========================================================== */

// ---------- Sozlamalar ----------
const EVENT_DATE = new Date("2027-03-18T09:00:00+05:00"); // Tadbir boshlanishi (Toshkent vaqti)
const EVENT_END = new Date("2027-03-18T17:00:00+05:00");  // Tadbir tugashi
const MAX_SEATS = 200;
const STORAGE_KEY = "cybersec2027_registrations";

// ---------- DOM elementlari ----------
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMinutes = document.getElementById("cdMinutes");
const cdSeconds = document.getElementById("cdSeconds");
const countdownMsg = document.getElementById("countdownMsg");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navLinks = document.querySelectorAll(".main-nav a");
const sections = document.querySelectorAll("main section[id]");
const toTopBtn = document.getElementById("toTop");

const form = document.getElementById("registerForm");
const formResult = document.getElementById("formResult");
const regCount = document.getElementById("regCount");

let timerId = null;

/* ==========================================================
   1. TESKARI HISOBLAGICH
   ========================================================== */

/** Sonni ikki xonali satrga aylantiradi: 7 -> "07" */
function pad(num) {
    return String(num).padStart(2, "0");
}

/** Millisekundni kun, soat, daqiqa va soniyaga ajratadi */
function splitTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    return {
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor((totalSeconds % 86400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60
    };
}

/** Hisoblagich qiymatlarini sahifaga yozadi */
function renderCountdown(t) {
    cdDays.textContent = pad(t.days);
    cdHours.textContent = pad(t.hours);
    cdMinutes.textContent = pad(t.minutes);
    cdSeconds.textContent = pad(t.seconds);
}

/** Har soniyada chaqiriladi: qolgan vaqtni hisoblaydi va holatni yangilaydi */
function updateCountdown() {
    const now = new Date();
    const diff = EVENT_DATE - now;

    if (diff > 0) {
        renderCountdown(splitTime(diff));
        countdownMsg.textContent = "Tadbir boshlanishiga qolgan vaqt";
        return;
    }

    // Vaqt tugadi — hisoblagich nolga tushadi va interval to'xtatiladi
    renderCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    countdownMsg.classList.add("finished");
    countdownMsg.textContent = now < EVENT_END
        ? "Tadbir hozir bo'lib o'tmoqda! Aktlar zaliga marhamat."
        : "Tadbir yakunlandi. Ishtirokingiz uchun rahmat!";
    clearInterval(timerId);
}

function startCountdown() {
    updateCountdown();                           // sahifa ochilishi bilan darhol ko'rsatish
    timerId = setInterval(updateCountdown, 1000); // so'ng har 1 soniyada yangilash
}

/* ==========================================================
   2. NAVIGATSIYA: mobil menyu, faol havola, tepaga qaytish
   ========================================================== */

function toggleMenu() {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
}

function closeMenu() {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}

/** Sahifa aylantirilganda hozirgi bo'limga mos menyu havolasini belgilaydi */
function highlightActiveLink() {
    const scrollPos = window.scrollY + 120;
    let currentId = "";

    sections.forEach(function (section) {
        if (scrollPos >= section.offsetTop) {
            currentId = section.id;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
}

function toggleToTopButton() {
    toTopBtn.classList.toggle("show", window.scrollY > 500);
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================
   3. RO'YXATDAN O'TISH FORMASI
   ========================================================== */

/** localStorage'dan ro'yxatdan o'tganlar massivini o'qiydi */
function loadRegistrations() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(data) ? data : [];
    } catch (e) {
        return [];
    }
}

function saveRegistrations(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function updateRegCount() {
    regCount.textContent = loadRegistrations().length;
}

/** Maydon ostiga xato xabarini chiqaradi yoki tozalaydi */
function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + "Error");
    errorEl.textContent = message;
    if (field.type !== "checkbox") {
        field.classList.toggle("invalid", message !== "");
    }
}

/** Formadagi qiymatlarni tekshiradi va topilgan xatolar sonini qaytaradi */
function validateForm(data) {
    let errors = 0;
    const namePattern = /^[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ'‘’ʻʼ\s-]{5,60}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
    const phonePattern = /^\+998\d{9}$/;

    if (data.fullName === "") {
        setError("fullName", "F.I.Sh. kiritilishi shart.");
        errors++;
    } else if (!namePattern.test(data.fullName) || data.fullName.split(/\s+/).length < 2) {
        setError("fullName", "Familiya va ismni harflar bilan kiriting (kamida 2 so'z).");
        errors++;
    } else {
        setError("fullName", "");
    }

    if (!emailPattern.test(data.email)) {
        setError("email", "To'g'ri elektron pochta kiriting (masalan: ali@mail.uz).");
        errors++;
    } else {
        setError("email", "");
    }

    if (!phonePattern.test(data.phone)) {
        setError("phone", "Raqam +998 bilan boshlanib, jami 12 ta raqamdan iborat bo'lsin.");
        errors++;
    } else {
        setError("phone", "");
    }

    if (data.role === "") {
        setError("role", "Ishtirokchi turini tanlang.");
        errors++;
    } else {
        setError("role", "");
    }

    if (!data.agree) {
        setError("agree", "Davom etish uchun rozilik belgisini qo'ying.");
        errors++;
    } else {
        setError("agree", "");
    }

    return errors;
}

/** Natija xabarini DOM'ga chiqaradi (textContent — XSS'dan xavfsiz) */
function showResult(type, title, text) {
    formResult.className = "form-result " + type;
    formResult.innerHTML = "";

    const strong = document.createElement("strong");
    strong.textContent = title;
    const p = document.createElement("p");
    p.textContent = text;

    formResult.append(strong, p);
}

function handleSubmit(event) {
    event.preventDefault();

    const data = {
        fullName: form.fullName.value.trim().replace(/\s+/g, " "),
        email: form.email.value.trim().toLowerCase(),
        phone: form.phone.value.replace(/[\s()-]/g, ""),
        role: document.getElementById("role").value, // form.role emas: Element.role (ARIA) bilan to'qnashadi
        agree: form.agree.checked
    };

    const errorCount = validateForm(data);
    if (errorCount > 0) {
        showResult("fail", "Xatolik!", "Formada " + errorCount + " ta xato bor. Iltimos, belgilangan maydonlarni tuzating.");
        return;
    }

    const list = loadRegistrations();

    if (list.length >= MAX_SEATS) {
        showResult("fail", "O'rinlar tugadi", "Afsuski, barcha " + MAX_SEATS + " ta o'rin band qilingan.");
        return;
    }

    const exists = list.some(function (item) {
        return item.email === data.email;
    });
    if (exists) {
        setError("email", "Bu pochta bilan allaqachon ro'yxatdan o'tilgan.");
        showResult("fail", "Takroriy ro'yxat", "Ushbu elektron pochta ro'yxatda mavjud.");
        return;
    }

    const participant = {
        id: list.length + 1,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        role: data.role,
        date: new Date().toLocaleString("uz-UZ")
    };
    list.push(participant);
    saveRegistrations(list);
    updateRegCount();

    showResult(
        "success",
        "Tabriklaymiz, " + participant.fullName + "!",
        "Siz №" + participant.id + " raqam bilan «" + participant.role +
        "» sifatida ro'yxatdan o'tdingiz. Tadbir: 18-mart, 2027-yil, 09:00."
    );
    form.reset();
}

/** Foydalanuvchi maydonni tuzatayotganda xato xabarini olib tashlaydi */
function clearFieldError(event) {
    const id = event.target.id;
    if (document.getElementById(id + "Error")) {
        setError(id, "");
    }
}

/* ==========================================================
   4. HODISALARNI ULASH
   ========================================================== */

function init() {
    startCountdown();
    updateRegCount();
    highlightActiveLink();

    menuToggle.addEventListener("click", toggleMenu);
    navLinks.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    window.addEventListener("scroll", function () {
        highlightActiveLink();
        toggleToTopButton();
    });
    toTopBtn.addEventListener("click", scrollToTop);

    form.addEventListener("submit", handleSubmit);
    form.addEventListener("input", clearFieldError);
    form.addEventListener("change", clearFieldError);
}

init();
