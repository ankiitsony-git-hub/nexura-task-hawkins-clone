

const revealElements = document.querySelectorAll(
  ".author-section, .book-section, .quote .text, .image-row img, .footer-container"
);

const revealOnScroll = () => {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 120) {
      el.classList.add("reveal");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();



let lastScroll = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll && currentScroll > 120) {
    navbar.style.transform = "translateY(-100%)";
  } else {
    navbar.style.transform = "translateY(0)";
  }

  lastScroll = currentScroll;
});


const parallaxImages = document.querySelectorAll(".scroll-image");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  parallaxImages.forEach((img, index) => {
    const speed = (index + 1) * 0.15;
    img.style.transform = `translateY(${scrollY * speed}px)`;
  });
});



const cards = document.querySelectorAll(
  ".book-cover, .scroll-card, .card-left, .card-right"
);

cards.forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 25;
    const rotateY = (centerX - x) / 25;

    card.style.transform = `
      perspective(800px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.05)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});


const heroVideo = document.querySelector(".videodiv video");

if (heroVideo) {
  heroVideo.play().catch(() => {
    heroVideo.muted = true;
    heroVideo.play();
  });
}



document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
