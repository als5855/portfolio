export async function loadComponent(selector, path) {

    const response = await fetch(path);

    const html = await response.text();

    document.querySelector(selector).innerHTML = html;

}