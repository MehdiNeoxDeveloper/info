const canvas = document.getElementById("rain");
const ctx = canvas.getContext("2d");

let drops = [];
let width = 0;
let height = 0;
let lastTime = 0;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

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

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 600 ? 65 : 130;

    drops = Array.from(
        { length: count },
        createDrop
    );
}

function animate(time) {
    if (!lastTime) lastTime = time;

    const delta = Math.min((time - lastTime) / 1000, 0.05);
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

    requestAnimationFrame(animate);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

if (!reducedMotion) {
    requestAnimationFrame(animate);
}