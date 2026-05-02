const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const revealEls = document.querySelectorAll(".reveal");
const testimonialQuote = document.querySelector("[data-testimonial] blockquote");
const testimonialPrev = document.querySelector("[data-testimonial-prev]");
const testimonialNext = document.querySelector("[data-testimonial-next]");

const testimonials = [
  '"Placeholder testimonial: Expert Pools helped us understand the plan, communicated clearly, and delivered a backyard our family uses constantly."',
  '"Placeholder testimonial: The project felt organized from the beginning, and the finished pool changed how we use our home."',
  '"Placeholder testimonial: We appreciated the workmanship, the attention to the details, and the care shown through the final walkthrough."',
];

let testimonialIndex = 0;

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("is-open");
  header.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

function setTestimonial(index) {
  testimonialIndex = (index + testimonials.length) % testimonials.length;
  testimonialQuote.style.opacity = "0";
  window.setTimeout(() => {
    testimonialQuote.textContent = testimonials[testimonialIndex];
    testimonialQuote.style.opacity = "1";
  }, 170);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  mobileNav.classList.toggle("is-open", !isOpen);
  header.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealEls.forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
  revealObserver.observe(el);
});

testimonialPrev.addEventListener("click", () => setTestimonial(testimonialIndex - 1));
testimonialNext.addEventListener("click", () => setTestimonial(testimonialIndex + 1));
