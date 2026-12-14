
export function initQualification() {

    const group = document.querySelector(".qualificationGroup");

    if (!group) return;

    const prevBtn = document.querySelector(".scrollPrev");
    const nextBtn = document.querySelector(".scrollNext");

    const scrollAmount = 1000;

    prevBtn?.addEventListener("click", () => {
        group.scrollBy({
            left: -scrollAmount,
            behavior: "smooth"
        });
    });

    nextBtn?.addEventListener("click", () => {
        group.scrollBy({
            left: scrollAmount,
            behavior: "smooth"
        });
    });

    group.addEventListener("wheel", (event) => {

        event.preventDefault();

        group.scrollBy({
            left: event.deltaY > 0
                ? scrollAmount
                : -scrollAmount,
            behavior: "smooth"
        });

    }, { passive: false });

}
