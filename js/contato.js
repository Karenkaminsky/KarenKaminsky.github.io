
/* =====================================================
   CONTATO - KAREN KAMINSKY
   INTERAÇÕES E VALIDAÇÕES
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       CONFIGURAÇÃO
    ================================================= */

    // Informe seu endereço de e-mail para receber mensagens.
    // Exemplo: const CONTACT_EMAIL = "seuemail@gmail.com";

    const CONTACT_EMAIL = "";


    /* =================================================
       ELEMENTOS
    ================================================= */

    const form = document.getElementById("contact-form");

    if (!form) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");

    const feedback = document.getElementById("form-feedback");
    const submitButton = document.getElementById("contact-submit");
    const characterCounter = document.getElementById("character-counter");


    /* =================================================
       CONTADOR DE CARACTERES
    ================================================= */

    function updateCharacterCounter() {

        const currentLength = messageInput.value.length;

        characterCounter.textContent =
            `${currentLength} / 2000`;

    }

    messageInput.addEventListener("input", updateCharacterCounter);

    updateCharacterCounter();


    /* =================================================
       FEEDBACK VISUAL
    ================================================= */

    function showFeedback(message, type) {

        feedback.textContent = message;

        feedback.className = `form-feedback visible ${type}`;

    }


    function clearFeedback() {

        feedback.textContent = "";

        feedback.className = "form-feedback";

    }


    /* =================================================
       CONTROLE DE ERROS
    ================================================= */

    function setFieldError(input, errorElement, message) {

        const wrapper = input.closest(".input-wrapper");

        if (wrapper) {

            wrapper.classList.add("has-error");

            wrapper.classList.remove("is-valid");

        }

        errorElement.textContent = message;

    }


    function setFieldValid(input, errorElement) {

        const wrapper = input.closest(".input-wrapper");

        if (wrapper) {

            wrapper.classList.remove("has-error");

            wrapper.classList.add("is-valid");

        }

        errorElement.textContent = "";

    }


    function resetField(input, errorElement) {

        const wrapper = input.closest(".input-wrapper");

        if (wrapper) {

            wrapper.classList.remove("has-error", "is-valid");

        }

        errorElement.textContent = "";

    }


    /* =================================================
       VALIDAÇÃO DE E-MAIL
    ================================================= */

    function isValidEmail(email) {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        return emailPattern.test(email);

    }


    /* =================================================
       VALIDAÇÃO DOS CAMPOS
    ================================================= */

    function validateForm() {

        let isValid = true;

        const nameError = document.getElementById("name-error");
        const emailError = document.getElementById("email-error");
        const subjectError = document.getElementById("subject-error");
        const messageError = document.getElementById("message-error");


        /* NOME */

        const name = nameInput.value.trim();

        if (name.length < 2) {

            setFieldError(
                nameInput,
                nameError,
                "Informe seu nome."
            );

            isValid = false;

        } else {

            setFieldValid(nameInput, nameError);

        }


        /* E-MAIL */

        const email = emailInput.value.trim();

        if (!isValidEmail(email)) {

            setFieldError(
                emailInput,
                emailError,
                "Informe um endereço de e-mail válido."
            );

            isValid = false;

        } else {

            setFieldValid(emailInput, emailError);

        }


        /* ASSUNTO */

        if (!subjectInput.value) {

            setFieldError(
                subjectInput,
                subjectError,
                "Selecione um assunto."
            );

            isValid = false;

        } else {

            setFieldValid(subjectInput, subjectError);

        }


        /* MENSAGEM */

        const message = messageInput.value.trim();

        if (message.length < 10) {

            setFieldError(
                messageInput,
                messageError,
                "A mensagem precisa ter pelo menos 10 caracteres."
            );

            isValid = false;

        } else if (message.length > 2000) {

            setFieldError(
                messageInput,
                messageError,
                "A mensagem ultrapassou o limite permitido."
            );

            isValid = false;

        } else {

            setFieldValid(messageInput, messageError);

        }


        return isValid;

    }


    /* =================================================
       VALIDAÇÃO EM TEMPO REAL
    ================================================= */

    const fields = [

        {
            input: nameInput,
            error: document.getElementById("name-error")
        },

        {
            input: emailInput,
            error: document.getElementById("email-error")
        },

        {
            input: subjectInput,
            error: document.getElementById("subject-error")
        },

        {
            input: messageInput,
            error: document.getElementById("message-error")
        }

    ];


    fields.forEach(({ input, error }) => {

        input.addEventListener("input", () => {

            resetField(input, error);

            clearFeedback();

        });

        input.addEventListener("change", () => {

            resetField(input, error);

            clearFeedback();

        });

    });


    /* =================================================
       ENVIO DO FORMULÁRIO
    ================================================= */

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        clearFeedback();

        const valid = validateForm();

        if (!valid) {

            showFeedback(
                "Verifique os campos destacados antes de continuar.",
                "error"
            );

            const firstInvalid =
                form.querySelector(".has-error input, .has-error select, .has-error textarea");

            if (firstInvalid) {

                firstInvalid.focus();

            }

            return;

        }


        /* CONFERE SE O E-MAIL FOI CONFIGURADO */

        if (!CONTACT_EMAIL.trim()) {

            showFeedback(
                "O formulário está validando corretamente, mas ainda precisa configurar o endereço de e-mail no arquivo contato.js para preparar o envio.",
                "info"
            );

            return;

        }


        /* PREPARA O CONTEÚDO */

        const name = nameInput.value.trim();

        const email = emailInput.value.trim();

        const subject = subjectInput.value;

        const message = messageInput.value.trim();


        const emailSubject =
            encodeURIComponent(`[Portfólio] ${subject}`);

        const emailBody =
            encodeURIComponent(
                `Olá, Karen!\n\n` +
                `Meu nome: ${name}\n` +
                `Meu e-mail: ${email}\n` +
                `Assunto: ${subject}\n\n` +
                `Mensagem:\n${message}\n\n` +
                `Enviado através do seu portfólio.`
            );


        /* ABRE O APLICATIVO DE E-MAIL */

        const mailtoLink =
            `mailto:${CONTACT_EMAIL.trim()}` +
            `?subject=${emailSubject}` +
            `&body=${emailBody}`;


        showFeedback(
            "Mensagem preparada! Confirme o envio no seu aplicativo de e-mail.",
            "success"
        );


        window.location.href = mailtoLink;

    });


    /* =================================================
       ANIMAÇÕES DE ENTRADA
    ================================================= */

    const revealElements =
        document.querySelectorAll(".contact-reveal");

    const reducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    if (reducedMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    } else {

        const observer = new IntersectionObserver(

            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


        revealElements.forEach(element => {

            observer.observe(element);

        });

    }

});
