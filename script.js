
const canvas = document.getElementById("rain");
const ctx = canvas.getContext("2d");

let drops = [];
let width = 0;
let height = 0;
let lastTime = 0;
let animationId = null;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// ساخت قطره باران
function createDrop() {
    return {
        x: Math.random() * width,
        y: Math.random() * height,
        length: 8 + Math.random() * 15,
        speed: 350 + Math.random() * 400,
        opacity: 0.12 + Math.random() * 0.22,
        thickness: 0.5 + Math.random() * 0.7
    };
}

// تنظیم اندازه Canvas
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

    const count = width < 600 ? 35 : 70;

    drops = Array.from(
        { length: count },
        createDrop
    );
}

// اجرای انیمیشن
function animate(time) {
    if (!lastTime) lastTime = time;

    const delta = Math.min(
        (time - lastTime) / 1000,
        0.05
    );

    lastTime = time;

    ctx.clearRect(0, 0, width, height);

    drops.forEach(drop => {
        drop.x -= drop.speed * delta * 0.22;
        drop.y += drop.speed * delta;

        ctx.beginPath();

        ctx.moveTo(drop.x, drop.y);

        ctx.lineTo(
            drop.x - drop.length * 0.22,
            drop.y + drop.length
        );

        ctx.strokeStyle =
            `rgba(220, 235, 255, ${drop.opacity})`;

        ctx.lineWidth = drop.thickness;
        ctx.lineCap = "round";
        ctx.stroke();

        if (drop.y > height + 20) {
            drop.y = -20;
            drop.x = Math.random() * width;
        }

        if (drop.x < -30) {
            drop.x = width + 20;
        }
    });

    animationId = requestAnimationFrame(animate);
}

// شروع باران
function startRain() {
    if (reducedMotion) return;
    if (document.hidden) return;
    if (animationId !== null) return;

    lastTime = 0;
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
    }, 150);
});

// توقف هنگام خروج از تب
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        stopRain();
    } else {
        startRain();
    }
});

// راه‌اندازی اولیه
resizeCanvas();
startRain();
