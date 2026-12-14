export function initProject() {
  const buttons = document.querySelectorAll(".projectBtn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const url = button.dataset.url;

      if (url) {
        window.open(url, "_blank");
      }
    });
  });
}