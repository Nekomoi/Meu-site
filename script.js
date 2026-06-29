document.addEventListener("DOMContentLoaded", function() {
    
    const botaoTema = document.getElementById("theme-toggle");
    
    if (localStorage.getItem("modo") === "escuro") {
        document.body.classList.add("dark-theme");
        botaoTema.innerText = "Modo Claro";
    } else {
        botaoTema.innerText = "Modo Escuro";
    }

    botaoTema.addEventListener("click", function() {
        document.body.classList.toggle("dark-theme");
        
        if (document.body.classList.contains("dark-theme")) {
            localStorage.setItem("modo", "escuro");
            botaoTema.innerText = "Modo Claro";
        } else {
            localStorage.setItem("modo", "claro");
            botaoTema.innerText = "Modo Escuro";
        }
    });

    const formulario = document.getElementById("contact-form");
    const divFeedback = document.getElementById("form-feedback");

    if (formulario) {
        formulario.addEventListener("submit", function(evento) {
            evento.preventDefault();

            const nome = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const mensagem = document.getElementById("message").value;

            divFeedback.className = "feedback-box";
            divFeedback.style.display = "none";

            if (nome === "" || email === "" || mensagem === "") {
                divFeedback.innerText = "Por favor, preencha todos os campos!";
                divFeedback.classList.add("box-error");
                divFeedback.style.display = "block";
                return;
            }

            if (!email.includes("@") || !email.includes(".")) {
                divFeedback.innerText = "Por favor, insira um e-mail válido contendo '@' e '.'";
                divFeedback.classList.add("box-error");
                divFeedback.style.display = "block";
                return;
            }

            divFeedback.innerText = "Mensagem enviada com sucesso!";
            divFeedback.classList.add("box-success");
            divFeedback.style.display = "block";

            formulario.reset();
        });
    }
});

