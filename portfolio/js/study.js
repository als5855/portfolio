import { loadComponent } from "./components.js";

export function initStudy() {
  
  const navItems = document.querySelectorAll(".studyNavItem"); 

  navItems.forEach(item => {

    item.addEventListener("click",async () => {

      const page = item.dataset.page;

      const path = `./components/study/${page === "frontend" ? "Frontend" : page === "backend" ? "Backend" : "DataBase" }.html`;

      await loadComponent("#studyContent", path);

      navItems.forEach(nav => {
        nav.classList.remove("active")
      });

      item.classList.add("active");
    });
  });

  loadComponent("#studyContent", "./components/study/Frontend.html");

}