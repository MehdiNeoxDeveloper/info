const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// افکت اسکرمبل فقط روی کلاس copyright (فقط حروف انگلیسی)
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

  window.addEventListener("load", () => {
    document.querySelectorAll(".copyright").forEach((el) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        if (walker.currentNode.nodeValue.trim()) scramble(walker.currentNode);
      }
    });
  });
})();

// ریپل + انیمیشن آیکون موقع کلیک روی لینک‌ها
(function () {
  if (reducedMotion) return;

  document.querySelectorAll(".social-links a").forEach((link) => {
    link.addEventListener("pointerdown", (e) => {
      // ریپل
      const rect = link.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = e.clientX - rect.left - size / 2 + "px";
      ripple.style.top = e.clientY - rect.top - size / 2 + "px";
      link.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());

      // انیمیشن آیکون
      const icon = link.querySelector("i");
      link.classList.remove("clicked");
      void link.offsetWidth; // ریست انیمیشن
      link.classList.add("clicked");
      icon.addEventListener("animationend", () => link.classList.remove("clicked"), { once: true });
    });
  });
})();

// کپی ایمیل
(function () {
  const btn = document.querySelector(".copy");
  if (!btn) return;
  const icon = btn.querySelector("i");
  const status = document.getElementById("copy-status");
  let timer;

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

  btn.addEventListener("click", async () => {
    const ok = await copyText(btn.dataset.copy);
    status.textContent = ok ? "ایمیل کپی شد" : "کپی نشد، دستی کپی کن";
    if (!ok) return;

    btn.classList.add("done");
    icon.className = "fa-solid fa-check";
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.classList.remove("done");
      icon.className = "fa-solid fa-copy";
      status.textContent = "";
    }, 1800);
  });
})();

// تغییر تم (دستی + هماهنگ با تنظیم گوشی تا وقتی کاربر انتخاب نکرده)
(function () {
  const root = document.documentElement;
  const btn = document.querySelector(".theme-toggle");
  const meta = document.getElementById("theme-color");
  if (!btn) return;

  const colors = { dark: "#131618", light: "#e8eeeb" };

  function stored() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }

  function setTheme(t) {
    root.setAttribute("data-theme", t);
    if (meta) meta.setAttribute("content", colors[t]);
    btn.setAttribute("aria-label", t === "dark" ? "تغییر به تم روشن" : "تغییر به تم تاریک");
  }

  setTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (e) {}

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

  // اگه کاربر دستی انتخاب نکرده، با تغییر تم گوشی عوض شه
  const mq = window.matchMedia("(prefers-color-scheme: light)");
  const onChange = (e) => { if (!stored()) setTheme(e.matches ? "light" : "dark"); };
  if (mq.addEventListener) mq.addEventListener("change", onChange);
})();
