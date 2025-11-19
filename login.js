// Aguarda o DOM (estrutura da página) ser totalmente carregado
document.addEventListener("DOMContentLoaded", () => {
    let senha_value = localStorage.getItem('senha');
    let email_value = localStorage.getItem('email');
    console.log(senha_value);
    console.log(email_value);

    // Seleciona os elementos do formulário
    const loginForm = document.getElementById("login-form");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const errorMessage = document.getElementById("error-message");

    // Adiciona um "ouvinte" ao evento de 'submit' (envio) do formulário
    loginForm.addEventListener("submit", (event) => {
        
        // Impede o comportamento padrão do formulário (que é recarregar a página)
        event.preventDefault();

        // Pega os valores dos campos, removendo espaços em branco
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Limpa mensagens de erro anteriores
        errorMessage.textContent = "";

        // --- Validação Simples ---
        if (email === "" || password === "") {
            errorMessage.textContent = "Por favor, preencha todos os campos.";
            return; // Para a execução
        }

        // --- Simulação de Login ---
        // Aqui você faria a lógica real de login (ex: enviar para um backend)
        // Vamos simular um login de sucesso e um de falha:
        
        if (email === email_value && password === senha_value) {
            // Sucesso
            errorMessage.textContent = "Login bem-sucedido! Redirecionando...";
            errorMessage.style.color = "green";

            // ***** NOVO: Define que o usuário está logado *****
            // Isso permite que o dashboard puxe o nome salvo no cadastro
            localStorage.setItem('isLoggedIn', 'true');

            // Simula um redirecionamento para a página principal após 2 segundos
            setTimeout(() => {
                window.location.href = "dashboard.html"; 
            }, 2000);

        } else {
            // Falha
            errorMessage.textContent = "E-mail ou senha inválidos.";
            errorMessage.style.color = "#d93025"; // Cor vermelha de erro
        }
    });

});