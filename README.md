# CyberSec Andijon 2027 — Konferensiya tanishtiruv sahifasi

**Fan:** Frontend dasturlash asoslari (mustaqil ta'lim)
**Mavzu:** 7 — Konferensiya (tadbir) tanishtiruv sahifasi
**Talaba:** Isaqov Azizbek, Axborot xavfsizligi yo'nalishi, 301-guruh
**OTM:** Andijon davlat universiteti, «Dasturiy injiniring» kafedrasi

## Loyiha tavsifi

Axborot xavfsizligi bo'yicha «CyberSec Andijon 2027» talabalar konferensiyasini tanishtiruvchi bir sahifali veb-sayt.
Sahifa HTML5, CSS3 va sof JavaScript'da (kutubxona va freymvorksiz) yozilgan.

### Sahifa bo'limlari
1. **Tadbir haqida va sana** — tavsif, sana, manzil, asosiy yo'nalishlar.
2. **Dastur jadvali** — `table`, `caption`, `thead`/`tbody`, `colspan` (tanaffuslar va sessiya sarlavhalari).
3. **Ma'ruzachilar kartalari** — CSS Grid asosidagi kartalar, `:hover` effekti.
4. **Ro'yxatdan o'tish** — kiritilgan qiymatlar tekshiriladigan forma.

### JavaScript vazifalari
- **Teskari hisoblagich** — tadbirgacha qolgan kun, soat, daqiqa va soniyani `setInterval` orqali har soniyada yangilaydi;
  vaqt tugaganda interval `clearInterval` bilan to'xtatiladi va xabar chiqadi.
- Ro'yxatdan o'tish formasini tekshirish (F.I.Sh., e-pochta, `+998` telefon, tanlov, rozilik), xatolarni maydon ostida ko'rsatish.
- Ishtirokchilar obyektlar massivida `localStorage`'da saqlanadi, takroriy e-pochta tekshiriladi, ro'yxatdagilar soni ko'rsatiladi.
- Mobil menyu (gamburger), faol bo'lim havolasini belgilash, «tepaga qaytish» tugmasi.

### Texnik talablar
- Semantik teglar: `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`.
- Maket: Flexbox + CSS Grid; `@media (max-width: 992px)` — planshet, `@media (max-width: 600px)` — telefon.
- Sticky navigatsiya, CSS o'zgaruvchilari, barcha rasmlarda mazmunli `alt`.

## Sun'iy intellekt vositalaridan foydalanish

Loyihani yaratishda sun'iy intellekt vositasi (Claude, Anthropic) yordamchi sifatida ishlatildi: kod loyihasi
va hisobot qoralamasi tayyorlashda. Men kodning har bir qismini tushuntirib bera olaman.

## Papka tuzilmasi

```
isaqov_azizbek_mavzu07/
├── index.html
├── css/style.css
├── js/script.js
├── images/        (logo.svg, hero.svg, speaker1-6.svg)
└── README.md
```

## Ishga tushirish

1. Repozitoriyni yuklab oling: `git clone <repozitoriy-havolasi>`
2. `index.html` faylini brauzerda oching (server talab qilinmaydi).
3. Yoki VS Code'da **Live Server** kengaytmasi bilan oching.

## Skrinshot

![Sahifa ko'rinishi](images/screenshot.png)
