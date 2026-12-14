import { loadComponent } from "./components.js";

function linkButton() {
  const buttons = document.querySelectorAll(".studyLinkBtn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const url = button.dataset.url;

      if (url) {
        window.open(url, "_blank");
      }
    });
  });
}

export async function initStudy() {
  const navItems = document.querySelectorAll(".studyNavItem");

  async function changePage(page) {
    const path = `./components/study/${
      page === "frontend"
        ? "Frontend"
        : page === "backend"
          ? "Backend"
          : "DataBase"
    }.html`;

    await loadComponent("#studyContent", path);

    linkButton();

    navItems.forEach((nav) => {
      nav.classList.remove("active");
    });

    const activeItem = document.querySelector(
      `.studyNavItem[data-page="${page}"]`,
    );

    activeItem?.classList.add("active");
  }

  navItems.forEach((item) => {
    item.addEventListener("click", async () => {
      changePage(item.dataset.page);
    });
  });

  await changePage("frontend");
}
