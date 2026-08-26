/* =========================================================
   VIVA MODA
   JAVASCRIPT PRINCIPAL
========================================================= */


/* =========================================================
   SELEÇÃO DOS ELEMENTOS
========================================================= */

const header = document.querySelector(".header");

const menuToggle = document.querySelector("#menuToggle");

const navbar = document.querySelector("#navbar");

const navLinks = document.querySelectorAll(".nav-link");

const backToTop = document.querySelector("#backToTop");

const topbar = document.querySelector(".topbar");

const topbarClose = document.querySelector(".topbar-close");

const currentYear = document.querySelector("#currentYear");


/* =========================================================
   ANO ATUAL NO FOOTER
========================================================= */

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================================
   MENU MOBILE
========================================================= */

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("active");

        menuToggle.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

        document.body.style.overflow = isOpen
            ? "hidden"
            : "";

    });

}


/* =========================================================
   FECHAR MENU AO CLICAR EM UM LINK
========================================================= */

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (navbar) {
            navbar.classList.remove("active");
        }

        if (menuToggle) {

            menuToggle.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

        document.body.style.overflow = "";

    });

});


/* =========================================================
   HEADER E BOTÃO VOLTAR AO TOPO
========================================================= */

function handleScroll() {

    const scrollPosition = window.scrollY;


    /* Header */

    if (header) {

        if (scrollPosition > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }


    /* Botão voltar ao topo */

    if (backToTop) {

        if (scrollPosition > 500) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

}

window.addEventListener("scroll", handleScroll);

handleScroll();


/* =========================================================
   VOLTAR AO TOPO
========================================================= */

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================================
   FECHAR AVISO SUPERIOR
========================================================= */

if (topbarClose && topbar) {

    topbarClose.addEventListener("click", () => {

        topbar.style.transition =
            "opacity 0.3s ease, transform 0.3s ease";

        topbar.style.opacity = "0";

        topbar.style.transform = "translateY(-100%)";


        setTimeout(() => {

            topbar.style.display = "none";

        }, 300);

    });

}


/* =========================================================
   LINK ATIVO CONFORME A SEÇÃO VISÍVEL
========================================================= */

const sections = document.querySelectorAll(
    "section[id], header[id]"
);


function updateActiveLink() {

    let currentSection = "inicio";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 180;

        const sectionHeight =
            section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach((link) => {

        link.classList.remove("active");

        const linkTarget =
            link.getAttribute("href")
                .replace("#", "");


        if (linkTarget === currentSection) {
            link.classList.add("active");
        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveLink
);

updateActiveLink();


/* =========================================================
   ANIMAÇÃO DE APARIÇÃO AO ROLAR A PÁGINA
========================================================= */

const animatedElements = document.querySelectorAll(
    ".product-card, .accessory-card, .collection-card, .about-content, .about-image-wrapper"
);


animatedElements.forEach((element) => {

    element.style.opacity = "0";

    element.style.transform = "translateY(25px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

});


const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";


                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


animatedElements.forEach((element) => {
    observer.observe(element);
});