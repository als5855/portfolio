
import { loadComponent } from "./components.js";
import { linkButton } from "./profile.js";
import { initQualification } from "./qualification.js";
import { gradation } from "./skill.js";

export async function initAboutMe() {

    const navItems = document.querySelectorAll(".aboutNavItem");
    const aboutContent = document.querySelector("#aboutContent");
    const aboutContainer = document.querySelector("#aboutCotainer");

    let hasEntered = false;

    
    async function changePage(page) {

    if (hasEntered) {
        aboutContent.classList.remove("is-visible");

        await new Promise(resolve => {
            const fallback = setTimeout(resolve, 1000);

            aboutContent.addEventListener("transitionend", (event) => {
                if (event.propertyName === "opacity") {
                    clearTimeout(fallback);
                    resolve();
                }
            }, { once: true });
        });
    }

    const path = `./components/about/${
        page === "profile" ? "Profile" :
        page === "activities" ? "ActivitesCareer" :
        page === "qualifications" ? "Qualifications" :
        "Skill"
    }.html`;

    await loadComponent("#aboutContent", path);

    if (page === "qualifications") {
        initQualification();
    }

    if (page === "profile") {
        linkButton();
    }

    if (page === "skill") {
        gradation();
    }

    if (hasEntered) {
        aboutContent.getBoundingClientRect();

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                aboutContent.classList.add("is-visible");
            });
        });
    }
}


    navItems.forEach(item => {

        item.addEventListener("click", async () => {

            const page = item.dataset.page;

            await changePage(page);

            navItems.forEach(nav => {
                nav.classList.remove("active");
            });

            item.classList.add("active");

        });

    });

    // 최초 Profile 로드
    await changePage("profile");

    // 스크롤 진입 감지
    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting && !hasEntered) {

                hasEntered = true;

                aboutContent.classList.add("is-visible");

                // 최초 진입 이후에는 감지 종료
                observer.disconnect();
            }

        });

    }, {
        threshold: 0.15
    });

    observer.observe(aboutContainer);
}
