
import { loadComponent } from "./components.js";
import { linkButton } from "./profile.js";

export async function initAboutMe() {

    const navItems = document.querySelectorAll(".aboutNavItem");

    async function changePage(page) {

        const path = `./components/about/${
            page === "profile" ? "Profile" :
            page === "activities" ? "ActivitesCareer" :
            page === "qualifications" ? "Qualifications" :
            "Skill"
        }.html`;

        await loadComponent("#aboutContent", path);

        if (page === "profile") {
            linkButton();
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

    await changePage("profile");
}
