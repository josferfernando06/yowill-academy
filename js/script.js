/*const matricula = {
    nome: "",
    telefone: "",
    email: "",
    cidade: "",
    curso: "",
    nivel: "",
    modalidade: "",
    horario: [],
    mensagem: "",
    data: "",
    origem: "website"
}
*/
/*
fetch("/api/matricula", {
   method: "POST",
   body: JSON.stringify(matricula)
}) */

const header = document.getElementById("header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 100) {

        header.classList.add("header-scroll");

    } else {

        header.classList.remove("header-scroll");

    }

});


const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.2
    }
);

const elementos = document.querySelectorAll("section");
elementos.forEach((elemento) => {

    observer.observe(elemento);

});


const menuToggle =
document.querySelector(".menu-toggle");

const menuClose =
document.querySelector(".close-menu");

const nav =
document.querySelector("nav");

menuToggle.addEventListener("click", () => {

    nav.classList.add("active");

});

const navLinks =
document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});

menuClose.addEventListener("click", () => {

    nav.classList.remove("active");

});



const backToTop =
document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target =
        +counter.getAttribute("data-target");

        const current =
        +counter.innerText;

        const increment =
        target / 100;

        if (current < target) {

            counter.innerText =
            Math.ceil(current + increment);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText =
            target;
        }
    };

    updateCounter();

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"
    });

});

