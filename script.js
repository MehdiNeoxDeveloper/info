const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const SITE_URL = "https://mehdineoxdeveloper.github.io/info/";
const root = document.documentElement;
const main = document.querySelector("main");


/* ========== حالت Desktop روی گوشی: صفحه رو بزرگ می‌کنه تا ریز نشه ========== */
(function () {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");

  function update() {
    const w = window.innerWidth;
    // مرورگر گوشی تو حالت Desktop عرض ~۹۸۰ میده، ولی صفحه‌ی فیزیکی کوچیکه
    const phoneDesktop = !fine.matches && w >= 700 && w / Math.max(screen.width, 1) > 1.35;
    root.classList.toggle("phone-desktop", phoneDesktop);
    if (phoneDesktop) {
      const z = Math.min(Math.max(w / 400, 1.2), 3.2);
      root.style.setProperty("--z", z.toFixed(3));
    } else {
      root.style.removeProperty("--z");
    }
  }

  update();
  window.addEventListener("resize", update);
  window.addEventListener("orientationchange", update);
})();

/* ========== ترجمه‌ها (متن‌ها رو اینجا ویرایش کن) ========== */
const I18N = {
  fa: {
    themeLabel: "تغییر تم",
    langLabel: "تغییر زبان",
    hello: "سلام، من مهدی‌نئوکس هستم",
    status: "آماده‌ی همکاری",
    bio: "برنامه‌نویس وب تازه‌کار که عاشق ساختن چیزهای ساده و کاربردیه. با HTML ، CSS و JavaScript پروژه می‌سازم، با Sketchware Pro اپ اندروید طراحی می‌کنم و گاهی هم بازی‌های کوچیک مرورگری مثل تتریس می‌نویسم. هر روز یه چیز جدید یاد می‌گیرم و سعی دارم بهترین‌ها رو در اختیارت بزارم.",
    skills: "مهارت‌ها",
    pct: " درصد",
    path: "مسیر یادگیری",
    tl1t: "HTML و CSS",
    tl1d: "شروع مسیر با ساخت صفحه‌های ساده",
    tl2t: "JavaScript",
    tl2d: "جون دادن به صفحه‌ها و ساخت ابزارهای کوچیک",
    tl3t: "Sketchware Pro",
    tl3d: "طراحی و ساخت اپ اندروید",
    tl4t: "بازی‌های مرورگری",
    tl4d: "مثل تتریس؛ و ادامه دارد…",
    projects: "پروژه‌ها",
    projectsSoon: "در حال آماده‌سازی… به‌زودی",
    contact: "ارتباط با من",
    linksLabel: "لینک‌ها",
    telegram: "تلگرام",
    github: "گیت‌هاب",
    coffee: "حمایت",
    copyEmail: "کپی ایمیل",
    share: "اشتراک‌گذاری",
    qr: "QR کد",
    qrTitle: "اسکن کن و سایت رو باز کن",
    close: "بستن",
    shareText: "سایت شخصی مهدی‌نئوکس",
    toastEmail: "ایمیل کپی شد",
    toastLink: "لینک سایت کپی شد",
    toastFail: "کپی نشد، دستی کپی کن",
    greet: { morning: "صبح بخیر ☀️", noon: "ظهر بخیر 🌤️", evening: "عصر بخیر 🌇", night: "شب بخیر 🌙" },
    roles: ["برنامه‌نویس وب", "سازنده‌ی اپ اندروید", "بازی‌ساز مرورگری", "در حال یادگیری هر روزه"]
  },
  en: {
    themeLabel: "Toggle theme",
    langLabel: "Change language",
    hello: "Hi, I'm MehdiNeox",
    status: "Open to work",
    bio: "A beginner web developer who loves building simple, useful things. I make projects with HTML, CSS and JavaScript, design Android apps with Sketchware Pro, and sometimes write small browser games like Tetris. I learn something new every day and try to share the best I can with you.",
    skills: "Skills",
    pct: "%",
    path: "Learning path",
    tl1t: "HTML & CSS",
    tl1d: "Started by building simple pages",
    tl2t: "JavaScript",
    tl2d: "Bringing pages to life and building small tools",
    tl3t: "Sketchware Pro",
    tl3d: "Designing and building Android apps",
    tl4t: "Browser games",
    tl4d: "Like Tetris — and counting…",
    projects: "Projects",
    projectsSoon: "In progress… coming soon",
    contact: "Contact me",
    linksLabel: "Links",
    telegram: "Telegram",
    github: "GitHub",
    coffee: "Support",
    copyEmail: "Copy email",
    share: "Share",
    qr: "QR code",
    qrTitle: "Scan to open the site",
    close: "Close",
    shareText: "MehdiNeox's personal website",
    toastEmail: "Email copied",
    toastLink: "Site link copied",
    toastFail: "Couldn't copy, please copy manually",
    greet: { morning: "Good morning ☀️", noon: "Good afternoon 🌤️", evening: "Good evening 🌇", night: "Good night 🌙" },
    roles: ["Web developer", "Android app maker", "Browser game maker", "Learning every day"]
  }
};


/* ========== صفحه‌ی ورود (Splash) ========== */
window.splashDone = new Promise((resolve) => {
  const splash = document.querySelector(".splash");
  if (!splash || !root.classList.contains("splash-on")) { resolve(); return; }

  try { sessionStorage.setItem("splash", "1"); } catch (e) {}

  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    splash.classList.add("leave");          // دایره‌ی بسته‌شونده
    root.classList.remove("splash-on");     // انیمیشن ورود صفحه شروع میشه
    setTimeout(() => { splash.remove(); resolve(); }, 850);
  }

  const loaded = new Promise((r) => {
    if (document.readyState === "complete") r();
    else window.addEventListener("load", r, { once: true });
  });
  const minTime = new Promise((r) => setTimeout(r, 2100));

  Promise.all([loaded, minTime]).then(finish);
  setTimeout(finish, 6000);                 // اگه چیزی گیر کرد
  splash.addEventListener("click", finish); // لمس = رد کردن
});

/* ========== ابزارها ========== */
function storedGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function storedSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) {}
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0;";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove();
    return ok;
  }
}

const toastEl = document.getElementById("toast");
let toastTimer;
function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1900);
}

/* ========== زبان ========== */
let lang = root.getAttribute("lang") === "en" ? "en" : "fa";
const t = (key) => I18N[lang][key];
const langSwitch = document.querySelector(".lang-switch");
const roleEl = document.querySelector(".role");
let roleIndex = 0;
let roleTimer;

function greetingKey() {
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return "morning";
  if (h >= 11 && h < 15) return "noon";
  if (h >= 15 && h < 19) return "evening";
  return "night";
}

function nextRole() {
  const list = I18N[lang].roles;
  roleIndex = (roleIndex + 1) % list.length;
  const out = roleEl.animate(
    [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-8px)" }],
    { duration: 220, easing: "ease-in", fill: "forwards" }
  );
  out.onfinish = () => {
    roleEl.textContent = list[roleIndex];
    roleEl.animate(
      [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 260, easing: "ease-out", fill: "forwards" }
    );
  };
}

function startRoles() {
  clearInterval(roleTimer);
  roleIndex = 0;
  roleEl.getAnimations().forEach((a) => a.cancel());
  roleEl.textContent = I18N[lang].roles[0];
  if (!reducedMotion) roleTimer = setInterval(nextRole, 2800);
}

function applyLang(next, animate) {
  lang = next;
  root.setAttribute("lang", next);
  root.setAttribute("dir", next === "en" ? "ltr" : "rtl");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = I18N[next][el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", I18N[next][el.dataset.i18nAria]);
  });
  document.querySelectorAll(".skill").forEach((skill) => {
    const p = skill.style.getPropertyValue("--p").trim();
    skill.querySelector(".ring").setAttribute("aria-label", p + I18N[next].pct);
  });

  document.getElementById("greeting").textContent = I18N[next].greet[greetingKey()];
  langSwitch.setAttribute("aria-checked", String(next === "en"));
  startRoles();

  if (animate && !reducedMotion) {
    main.animate(
      [{ opacity: 0.25, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
      { duration: 320, easing: "ease-out" }
    );
  }
}

langSwitch.addEventListener("click", () => {
  const next = lang === "fa" ? "en" : "fa";
  storedSet("lang", next);
  applyLang(next, true);
});

applyLang(lang, false);

/* ========== افکت اسکرمبل فقط روی کلاس copyright (فقط حروف انگلیسی) ========== */
(function () {
  if (reducedMotion) return;

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

  function scramble(node, duration = 1500) {
    const final = node.nodeValue;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const revealed = Math.floor(progress * final.length);

      node.nodeValue = final
        .split("")
        .map((ch, i) => {
          if (i < revealed || !/[A-Za-z]/.test(ch)) return ch;
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");

      if (progress < 1) requestAnimationFrame(frame);
      else node.nodeValue = final;
    }

    requestAnimationFrame(frame);
  }

  // بعد از تموم شدن splash شروع میشه
  window.splashDone.then(() => {
    document.querySelectorAll(".copyright").forEach((el) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        if (walker.currentNode.nodeValue.trim()) scramble(walker.currentNode);
      }
    });
  });
})();

/* ========== ریپل + انیمیشن آیکون موقع کلیک روی لینک‌ها ========== */
(function () {
  if (reducedMotion) return;

  document.querySelectorAll(".social-links a").forEach((link) => {
    link.addEventListener("pointerdown", (e) => {
      const rect = link.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = e.clientX - rect.left - size / 2 + "px";
      ripple.style.top = e.clientY - rect.top - size / 2 + "px";
      link.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());

      const icon = link.querySelector("i");
      link.classList.remove("clicked");
      void link.offsetWidth; // ریست انیمیشن
      link.classList.add("clicked");
      icon.addEventListener("animationend", () => link.classList.remove("clicked"), { once: true });
    });
  });
})();

/* ========== کپی ایمیل ========== */
(function () {
  const btn = document.querySelector(".copy");
  if (!btn) return;
  const icon = btn.querySelector("i");
  let timer;

  btn.addEventListener("click", async () => {
    const ok = await copyText(btn.dataset.copy);
    toast(ok ? t("toastEmail") : t("toastFail"));
    if (!ok) return;

    btn.classList.add("done");
    icon.className = "fa-solid fa-check";
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.classList.remove("done");
      icon.className = "fa-solid fa-copy";
    }, 1800);
  });
})();

/* ========== اشتراک‌گذاری و QR ========== */
(function () {
  const shareBtn = document.querySelector(".share-btn");
  const qrBtn = document.querySelector(".qr-btn");
  const dialog = document.querySelector(".qr-dialog");

  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const data = { title: "MehdiNeox", text: t("shareText"), url: SITE_URL };
      if (navigator.share) {
        try { await navigator.share(data); } catch (e) { /* کاربر بستش */ }
        return;
      }
      const ok = await copyText(SITE_URL);
      toast(ok ? t("toastLink") : t("toastFail"));
    });
  }

  if (qrBtn && dialog) {
    qrBtn.addEventListener("click", () => {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
    dialog.querySelector(".qr-close").addEventListener("click", () => dialog.close());
    // کلیک روی پس‌زمینه‌ی تار پنجره رو می‌بنده
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  }
})();

/* ========== تم (دستی + هماهنگ با تنظیم گوشی تا وقتی کاربر انتخاب نکرده) ========== */
(function () {
  const btn = document.querySelector(".theme-switch");
  const meta = document.getElementById("theme-color");
  if (!btn) return;

  const colors = { dark: "#131618", light: "#e8eeeb" };

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (meta) meta.setAttribute("content", colors[theme]);
    btn.setAttribute("aria-checked", String(theme === "light"));
  }

  setTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    storedSet("theme", next);

    if (!document.startViewTransition || reducedMotion) {
      setTheme(next);
      return;
    }

    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => setTheme(next));
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
      );
    });
  });

  const mq = window.matchMedia("(prefers-color-scheme: light)");
  const onChange = (e) => { if (!storedGet("theme")) setTheme(e.matches ? "light" : "dark"); };
  if (mq.addEventListener) mq.addEventListener("change", onChange);
})();

/* ========== PWA: ثبت Service Worker (فقط روی https یا localhost) ========== */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
