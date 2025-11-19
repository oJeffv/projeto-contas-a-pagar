// Aguarda o DOM ser totalmente carregado
document.addEventListener("DOMContentLoaded", () => {

    // Seleciona os elementos do formulário de cadastro
    const registerForm = document.getElementById("register-form");
    const nomeInput = document.getElementById("nome");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirm-password");
    const errorMessage = document.getElementById("error-message");

    // Adiciona o "ouvinte" ao evento de submit do formulário
    registerForm.addEventListener("submit", (event) => {

        // Impede o comportamento padrão (recarregar a página)
        event.preventDefault();

        // Pega os valores e remove espaços em branco
        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();

        // Limpa mensagens de erro anteriores
        errorMessage.textContent = "";
        errorMessage.style.color = "#d93025"; // Reseta para cor de erro

        // --- Validações ---
        if (nome === "" || email === "" || password === "" || confirmPassword === "") {
            errorMessage.textContent = "Por favor, preencha todos os campos.";
            return;
        }

        if (password.length < 6) {
            errorMessage.textContent = "A senha deve ter no mínimo 6 caracteres.";
            return;
        }

        if (password !== confirmPassword) {
            errorMessage.textContent = "As senhas não coincidem.";
            return;
        }

        // --- Simulação de Sucesso ---
        // Se todas as validações passaram:
        errorMessage.textContent = "Conta criada com sucesso! Redirecionando...";
        errorMessage.style.color = "green";

        // ***** NOVO: Salva o nome do usuário no localStorage *****
        localStorage.setItem('userName', nome);
        localStorage.setItem('email', email);
        localStorage.setItem('senha', password);
        console.log("senha salva:", password);
        console.log("email salvo:", email);

        // Simula redirecionamento para a tela de login após 2 segundos
        setTimeout(() => {
            // Redireciona para a página de login (login.html)
            window.location.href = "login.html";
        }, 2000);

    });
});