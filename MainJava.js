// =====================
// MOBILE MENU TOGGLE
// =====================
const menuBtn = document.getElementById("mobile-menu");
const navList = document.getElementById("nav-list");

if (menuBtn && navList) {

  // Toggle mobile menu
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navList.classList.toggle("active");

    const icon = menuBtn.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
});

  // Close menu when a navigation link is clicked
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navList.classList.remove("active");
    });
  });

  // Close menu when clicking outside
  window.addEventListener("click", (e) => {
    if (!navList.contains(e.target) && !menuBtn.contains(e.target)) {
        navList.classList.remove("active");

        const icon = menuBtn.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-times");
    }
});

}

// =====================
// FAQ TOGGLE
// =====================
document.querySelectorAll(".faq-question").forEach(question => {

  question.addEventListener("click", () => {

    const item = question.parentElement;
    const answer = item.querySelector(".faq-answer");

    item.classList.toggle("active");

    if (item.classList.contains("active")) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = null;
    }

  });

});

// =====================
// CONTACT FORM
// =====================
const contactForm = document.getElementById("contactForm");

contactForm?.addEventListener("submit", (e) => {

  e.preventDefault();

  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const message = document.getElementById("userMessage").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields");
    return;
  }

  console.log({ name, email, message });

  contactForm.reset();

  alert("Message sent successfully!");

});

// =====================
// SEARCH FORM
// =====================
const searchForm = document.querySelector(".search-container");

searchForm?.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Search feature coming soon!");

});

// =====================
// SMOOTH SCROLL WITH NAVBAR OFFSET
// =====================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (e) {

    const target = document.querySelector(this.getAttribute("href"));

    if (!target) return;

    e.preventDefault();

    const navbar = document.querySelector(".navbar");
    const offset = navbar.offsetHeight + 15;

    const top =
      target.getBoundingClientRect().top +
      window.pageYOffset -
      offset;

    window.scrollTo({
      top,
      behavior: "smooth"
    });

  });

});