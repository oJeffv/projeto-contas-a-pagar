// Aguarda o DOM ser totalmente carregado
document.addEventListener("DOMContentLoaded", () => {

    // --- LÓGICA DE BOAS-VINDAS ---
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName');
    const welcomeMessage = document.getElementById('welcome-message');

    // Se o usuário estiver logado E um nome de usuário estiver salvo
    if (isLoggedIn === 'true' && userName && welcomeMessage) {
        welcomeMessage.textContent = `Olá ${userName}, aqui está a sua gestão financeira!`;
    }

    // --- LÓGICA DE LOGOUT ---
    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', () => {
            // Limpa os dados do usuário ao sair
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userName');
            // O link já redireciona para login.html
        });
    }

    // --- LÓGICA DAS ABAS (TABS) ---
    const tabButtons = document.querySelectorAll(".tab-button");
    const expenseItems = document.querySelectorAll(".expense-item");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove 'active' de todos os botões
            tabButtons.forEach(btn => btn.classList.remove("active"));
            // Adiciona 'active' ao botão clicado
            button.classList.add("active");

            const status = button.getAttribute("data-status");

            // Mostra ou esconde itens da lista
            expenseItems.forEach(item => {
                if (status === "todas" || item.getAttribute("data-status") === status) {
                    item.style.display = "flex"; // Mostra
                } else {
                    item.style.display = "none"; // Esconde
                }
            });
        });
    });


    // --- LÓGICA DOS GRÁFICOS (CHART.JS) ---

    // 1. Gráfico de Status (Doughnut)
    const statusCtx = document.getElementById('statusChart');
    if (statusCtx) {
        new Chart(statusCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['A Pagar', 'Atrasadas', 'Pagas'],
                datasets: [{
                    data: [45, 3, 52], // Valores em % (R$ 1000.40, R$ 68.90, R$ 1150.00)
                    backgroundColor: [
                        '#ffc107', // A Pagar (Amarelo)
                        '#d93025', // Atrasadas (Vermelho)
                        '#1e874a'  // Pagas (Verde)
                    ],
                    borderColor: '#fff',
                    borderWidth: 4,
                    hoverBorderWidth: 4,
                    hoverBorderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        display: false // Esconde a legenda padrão
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    }
                }
            }
        });
    }

    // 2. Gráfico de Gastos (Bar)
    const gastosCtx = document.getElementById('gastosChart');
    if (gastosCtx) {
        new Chart(gastosCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Alimentação', 'Educação', 'Saúde', 'Utilidades', 'Moradia', 'Comunicação'],
                datasets: [{
                    label: 'Gastos por Categoria',
                    data: [620, 450, 380, 350.4, 320, 99.9], // Valores R$
                    backgroundColor: [ // Usei um gradiente de Roxo
                        '#6f42c1',
                        '#8a2be2',
                        '#9932cc',
                        '#a149d3',
                        '#b163de',
                        '#c07efb'
                    ],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // Esconde a legenda
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'R$ ' + value;
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false // Esconde linhas de grade no eixo X
                        }
                    }
                }
            }
        });
    }

});