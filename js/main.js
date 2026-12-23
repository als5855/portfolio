import { loadComponent } from "./components.js";
import { initAboutMe } from "./aboutme.js";
import { initStudy } from "./study.js";
import { initHeader } from "./header.js";
import { initProject } from "./project.js";

const sections = [
  "#header",
  "#about",
  "#study",
  "#teamproject",
  "#personalproject",
  "#footer"
]

let currentSection = 0;
let isScrolling = false;


function initFullPageScroll() {
  const sectionElements = sections
    .map((selector) => document.querySelector(selector))
    .filter(Boolean);

    currentSection = sectionElements.findIndex((section) => {
      return section.getBoundingClientRect().top >= -10;
    });

    if (currentSection === -1) {
      currentSection = 0;
    }

    window.addEventListener("wheel", (event) => {
    event.preventDefault();

    if (isScrolling || event.deltaY === 0) return;

    const direction = event.deltaY > 0 ? 1 : -1;
    const nextSection = currentSection + direction;

    if (nextSection < 0 || nextSection >= sectionElements.length) return;

    isScrolling = true;
    currentSection = nextSection;

    window.scrollTo({
      top: sectionElements[nextSection].offsetTop,
      behavior: "smooth"
    });

    setTimeout(() => {
      isScrolling = false;
    }, 1000);
  }, { passive: false });
}

async function initApp() {

    await loadComponent(
        "#header",
        "./components/Header.html"
    );

    await loadComponent(
        "#about",
        "./components/about/AboutMe.html"
    );

    await loadComponent(
      "#study",
      "./components/study/Study.html"
    );
    
    await loadComponent(
      "#teamproject",
      "./components/project/TeamProject.html"
    );
    
    await loadComponent(
      "#personalproject",
      "./components/project/PersonalProject.html"
    );

    await loadComponent(
      "#footer",
      "./components/Footer.html"
    )
    
    await initAboutMe();
    initStudy();
    await initHeader();
    initProject();

    initFullPageScroll();
}

initApp();

