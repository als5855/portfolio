import { loadComponent } from "./components.js";
import { initAboutMe } from "./aboutme.js";
import { initStudy } from "./study.js";
import { initHeader } from "./header.js";
import { initProject } from "./project.js";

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
}

initApp();