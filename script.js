
/* MIDNIGHT EXPERIENCE 2027 */

// COUNTDOWN

const newYear = new Date("January 1, 2027 00:00:00").getTime();

const timer = setInterval(function () {

    const now = new Date().getTime();
    const distance = newYear - now;

    if (distance <= 0) {

        clearInterval(timer);

        document.getElementById("countdown").innerHTML =
            "HAPPY NEW YEAR!";

        return;
    }

    document.getElementById("days").textContent =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor((distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60));

    document.getElementById("minutes").textContent =
        Math.floor((distance % (1000 * 60 * 60)) /
        (1000 * 60));

    document.getElementById("seconds").textContent =
        Math.floor((distance % (1000 * 60)) / 1000);

}, 1000);


// CELEBRATION ELEMENTS

const celebrateBtn = document.getElementById("celebrateBtn");
const celebrationScreen = document.getElementById("celebrationScreen");
const backBtn = document.getElementById("backBtn");
const goldenFlash = document.getElementById("goldenFlash");


// FIREWORKS CANVAS

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

let particles = [];
let fireworksInterval;


// CREATE FIREWORKS

function createFirework(x, y) {

    for (let i = 0; i < 100; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: Math.random() * 60 + 20,
            alpha: 1,
color: [0, 120, 240, 45][Math.floor(Math.random() * 4)],
size: Math.random() * 3 + 1
         
        });

    }
}


// ANIMATE FIREWORKS

function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(function (p) {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.03;
        p.alpha -= 0.008;

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

       ctx.fillStyle = `hsla(${p.color}, 100%, 60%, ${p.alpha})`;

        ctx.shadowBlur = 15;
        ctx.shadowColor = "#d4af37";

        ctx.fill();

    });

    particles = particles.filter(p => p.alpha > 0);

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


// START CELEBRATION

celebrateBtn.addEventListener("click", function () {

    celebrationScreen.style.display = "flex";

    setTimeout(function () {
        celebrationScreen.classList.add("show");
    }, 50);

    goldenFlash.classList.remove("active");

    void goldenFlash.offsetWidth;

    goldenFlash.classList.add("active");

    // Initial fireworks

    createFirework(canvas.width * 0.3, canvas.height * 0.4);
    createFirework(canvas.width * 0.7, canvas.height * 0.3);
    createFirework(canvas.width * 0.5, canvas.height * 0.2);

    // Continuous fireworks

    clearInterval(fireworksInterval);

    fireworksInterval = setInterval(function () {

        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.5;

        createFirework(x, y);

    }, 900);

});


// RETURN TO OPENING SCREEN

backBtn.addEventListener("click", function () {

    celebrationScreen.classList.remove("show");

    clearInterval(fireworksInterval);

    setTimeout(function () {

        celebrationScreen.style.display = "none";

    }, 1500);

});
