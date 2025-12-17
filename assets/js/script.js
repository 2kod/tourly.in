'use strict';

/*-----------------------------------*\
 * NAVBAR TOGGLE
\*-----------------------------------*/

const overlay = document.querySelector("[data-overlay]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");
const navLinks = document.querySelectorAll("[data-nav-link]");

const navElemArr = [navOpenBtn, navCloseBtn, overlay];

const navToggleEvent = function (elem) {
  for (let i = 0; i < elem.length; i++) {
    elem[i].addEventListener("click", function () {
      navbar.classList.toggle("active");
      overlay.classList.toggle("active");
    });
  }
}

navToggleEvent(navElemArr);
navToggleEvent(navLinks);


/*-----------------------------------*\
 * HEADER STICKY & GO TO TOP
\*-----------------------------------*/

const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 200) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }
});


/*-----------------------------------*\
 * SMOOTH SCROLL FOR ANCHOR LINKS
\*-----------------------------------*/

const smoothLinks = document.querySelectorAll('a[href^="#"]');
smoothLinks.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if(target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});


/*-----------------------------------*\
 * ACTIVE NAV LINK HIGHLIGHT ON SCROLL
\*-----------------------------------*/

const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", function () {
  let scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.navbar-link[href="#${sectionId}"]`);
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink?.classList.add("active");
    } else {
      navLink?.classList.remove("active");
    }
  });
});


/*-----------------------------------*\
 * SCROLL ANIMATIONS
\*-----------------------------------*/

const scrollElements = document.querySelectorAll(".section-title, .section-text, .popular-card, .package-card, .gallery-item");
const elementInView = (el, dividend = 1.25) => {
  const elementTop = el.getBoundingClientRect().top;
  return elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend;
};

const displayScrollElement = (element) => {
  element.classList.add("scrolled");
};

const hideScrollElement = (element) => {
  element.classList.remove("scrolled");
};

const handleScrollAnimation = () => {
  scrollElements.forEach(el => {
    if (elementInView(el, 1.25)) displayScrollElement(el);
    else hideScrollElement(el);
  });
};

window.addEventListener("scroll", () => {
  handleScrollAnimation();
});


/*-----------------------------------*\
 * TOUR SEARCH FORM VALIDATION
\*-----------------------------------*/

const tourForm = document.querySelector(".tour-search-form");

if (tourForm) {
  tourForm.addEventListener("submit", function (e) {
    const destination = document.querySelector("#destination");
    const people = document.querySelector("#people");
    const checkin = document.querySelector("#checkin");
    const checkout = document.querySelector("#checkout");

    if (!destination.value.trim() || !people.value.trim() || !checkin.value || !checkout.value) {
      alert("Please fill all required fields!");
      e.preventDefault();
    } else if (new Date(checkin.value) > new Date(checkout.value)) {
      alert("Check-in date cannot be after check-out date!");
      e.preventDefault();
    }
  });
}
