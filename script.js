
const canvas = document.getElementById("rain");
const ctx = canvas.getContext("2d");

let drops = [];
let width = 0;
let height = 0;
let animationId = null;
let lastFrame = 0;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// ساخت قطره‌ها
function createDrop() {
    return {
        x: Math.random() * width,
        y: Math.random() * height,
        length: 8 + Math.random() * 15,
        speed: 350 + Math.random() * 300
    };
}

// تنظیم اندازه صفحه
function resizeCanvas() {
    const dpr = Math.min(
        window.devicePixelRatio || 1,
        1.25
    );

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 600 ? 35 : 65;

    drops = Array.from(
        { length: count },
        createDrop
    );
}

// رسم باران
function animate(time) {
    animationId = null;

    if (document.hidden || reducedMotion) return;

    // محدودیت انیمیشن به حدود 30 فریم
    if (time - lastFrame < 33) {
        animationId = requestAnimationFrame(animate);
        return;
    }

    const delta = Math.min(
        (time - (lastFrame || time)) / 1000,
        0.05
    );

    lastFrame = time;

    ctx.clearRect(0, 0, width, height);

    // رسم همه قطره‌ها در یک مسیر
    ctx.beginPath();

    drops.forEach(drop => {
        drop.x -= drop.speed * delta * 0.22;
        drop.y += drop.speed * delta;

        ctx.moveTo(drop.x, drop.y);

        ctx.lineTo(
            drop.x - drop.length * 0.22,
            drop.y + drop.length
        );

        if (drop.y > height + 20) {
            drop.y = -20;
            drop.x = Math.random() * width;
        }

        if (drop.x < -30) {
            drop.x = width + 20;
        }
    });

    ctx.strokeStyle = "rgba(220, 235, 255, 0.2)";
    ctx.lineWidth = 0.8;
    ctx.lineCap = "round";
    ctx.stroke();

    animationId = requestAnimationFrame(animate);
}

// شروع باران
function startRain() {
    if (reducedMotion) return;
    if (document.hidden) return;
    if (animationId !== null) return;

    lastFrame = 0;
    animationId = requestAnimationFrame(animate);
}

// توقف باران
function stopRain() {
    if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
}

// تغییر اندازه صفحه
let resizeTimer;

window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
        resizeCanvas();
    }, 200);
});

// مدیریت تب مرورگر
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        stopRain();
    } else {
        startRain();
    }
});

// اجرا
resizeCanvas();
startRain();
