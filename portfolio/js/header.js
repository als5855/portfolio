export async function initHeader() {

    const burger = document.querySelector(".menuTrigger");
    const container = document.querySelector("#burgerMenuContainer");

    const response = await fetch("./components/BurgerMenu.html");
    const html = await response.text();

    container.innerHTML = html;

    const burgerMenu = document.querySelector("#burgerMenu");

    burgerMenu.classList.remove("active");

    // 햄버거 버튼 클릭
    burger.addEventListener("click", (e) => {
        e.preventDefault();

        burger.classList.toggle("active");
        burgerMenu.classList.toggle("active");
    });
}