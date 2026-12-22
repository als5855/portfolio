export function linkButton() {

const buttons = document.querySelectorAll(".linkBtn");

  buttons.forEach((button) => {

    button.addEventListener("click" , () => {
      const url = button.dataset.url;

      if(url) {
        window.open(url, "_blank");
      }
    });
  });
}