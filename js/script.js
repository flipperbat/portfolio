/* =====================================
   MENU MOBILE
===================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle){

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuToggle.classList.toggle("open");

    });

}

/* =====================================
   BOTÃO VOLTAR AO TOPO
===================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        backToTop.style.display = "block";

    }else{

        backToTop.style.display = "none";

    }

});

if(backToTop){

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}

/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll(){

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if(elementTop < windowHeight - revealPoint){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* =====================================
   FILTRO DE PROJETOS
===================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

if(filterButtons.length > 0){

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            const filter = button.dataset.filter;

            projectCards.forEach(card => {

                if(
                    filter === "all" ||
                    card.dataset.category === filter
                ){

                    card.style.display = "block";

                }else{

                    card.style.display = "none";

                }

            });

        });

    });

}

/* =====================================
   FORMULÁRIO DE CONTATO
===================================== */

const contactForm = document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name =
        document.getElementById("name").value.trim();

        const email =
        document.getElementById("email").value.trim();

        const subject =
        document.getElementById("subject").value.trim();

        const message =
        document.getElementById("message").value.trim();

        const feedback =
        document.getElementById("formMessage");

        const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(name.length < 3){

            feedback.style.color = "#ff5555";

            feedback.textContent =
            "O nome deve possuir pelo menos 3 caracteres.";

            return;

        }

        if(!emailRegex.test(email)){

            feedback.style.color = "#ff5555";

            feedback.textContent =
            "Digite um e-mail válido.";

            return;

        }

        if(subject.length < 5){

            feedback.style.color = "#ff5555";

            feedback.textContent =
            "O assunto deve possuir pelo menos 5 caracteres.";

            return;

        }

        if(message.length < 10){

            feedback.style.color = "#ff5555";

            feedback.textContent =
            "A mensagem deve possuir pelo menos 10 caracteres.";

            return;

        }

        feedback.style.color = "#00ff88";

        feedback.textContent =
        "Mensagem enviada com sucesso!";

        contactForm.reset();

    });

}

/* =====================================
   EFEITO DE DIGITAÇÃO
===================================== */

const heroTitle = document.querySelector(".hero h2");

if(heroTitle){

    const originalText = heroTitle.textContent;

    heroTitle.textContent = "";

    let index = 0;

    function typeWriter(){

        if(index < originalText.length){

            heroTitle.textContent +=
            originalText.charAt(index);

            index++;

            setTimeout(typeWriter, 70);

        }

    }

    typeWriter();

}

/* =====================================
   EFEITO PARALLAX SUAVE
===================================== */

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    if(hero){

        let offset = window.pageYOffset;

        hero.style.backgroundPositionY =
        offset * 0.4 + "px";

    }

});

/* =====================================
   HOVER DINÂMICO NOS CARDS
===================================== */

const cards = document.querySelectorAll(
    ".project-card, .skill-card, .stat-card"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
        "translateY(-10px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "";

    });

});

/* =====================================
   CONTADOR ANIMADO
===================================== */

const counters =
document.querySelectorAll(".stat-card h3");

function animateCounters(){

    counters.forEach(counter => {

        const text = counter.innerText;

        const target =
        parseInt(text.replace(/\D/g,""));

        if(isNaN(target)) return;

        let count = 0;

        const speed = target / 60;

        function update(){

            if(count < target){

                count += speed;

                counter.innerText =
                Math.floor(count) + "+";

                requestAnimationFrame(update);

            }else{

                counter.innerText = text;

            }

        }

        update();

    });

}

const statsSection =
document.querySelector(".stats");

if(statsSection){

    const observer =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                animateCounters();

                observer.disconnect();

            }

        });

    });

    observer.observe(statsSection);

}

/* =====================================
   ANO AUTOMÁTICO NO FOOTER
===================================== */

document.querySelectorAll("footer p")
.forEach(footer => {

    footer.innerHTML =
    `© ${new Date().getFullYear()} Flipperbat - Todos os direitos reservados.`;

});