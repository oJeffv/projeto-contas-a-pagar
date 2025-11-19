document.addEventListener("DOMContentLoaded", () => {

    // --- LÓGICA DE LOGOUT ---
    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', () => {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userName');
        });
    }

    // --- LÓGICA DO MODAL (Abrir/Fechar) ---
    const modalOverlay = document.getElementById("modal-overlay");
    const openModalBtn = document.getElementById("open-modal-btn");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const cancelModalBtn = document.getElementById("cancel-modal-btn");

    if (openModalBtn) {
        openModalBtn.addEventListener("click", () => {
            modalOverlay.style.display = "flex";
        });
    }
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
            modalOverlay.style.display = "none";
        });
    }
    if (cancelModalBtn) {
        cancelModalBtn.addEventListener("click", () => {
            modalOverlay.style.display = "none";
        });
    }
    if (modalOverlay) {
        modalOverlay.addEventListener("click", (event) => {
            if (event.target === modalOverlay) {
                modalOverlay.style.display = "none";
            }
        });
    }

    // --- MÁSCARA DE DATA AUTOMÁTICA ---
    const expenseDateInput = document.getElementById("expense-date");
    if (expenseDateInput) {
        expenseDateInput.addEventListener("input", (e) => {
            let value = e.target.value.replace(/\D/g, ""); // Remove tudo que não for dígito
            
            if (value.length > 2) {
                value = value.substring(0, 2) + "/" + value.substring(2);
            }
            if (value.length > 5) {
                value = value.substring(0, 5) + "/" + value.substring(5, 9); // Limita a 4 dígitos no ano
            }
            e.target.value = value;
        });
    }

    // --- LÓGICA DE CRIAR NOVA DESPESA ---
    const newExpenseForm = document.getElementById("new-expense-form");
    const expenseListContainer = document.getElementById("expense-list-container");

    if (newExpenseForm) {
        newExpenseForm.addEventListener("submit", (event) => {
            event.preventDefault(); 
            
            // 1. Pegar dados do formulário
            const name = document.getElementById("expense-name").value;
            const desc = document.getElementById("expense-desc").value || "Sem descrição";
            const value = parseFloat(document.getElementById("expense-value").value);
            const dateStr = document.getElementById("expense-date").value;
            const categorySelect = document.getElementById("expense-category");
            const categoryValue = categorySelect.value;
            const categoryText = categorySelect.options[categorySelect.selectedIndex].text.split(' (')[0];

            // 2. Determinar o Status (Atrasada ou A Pagar)
            const today = new Date();
            today.setHours(0, 0, 0, 0); // Zera o tempo para comparar só a data

            const [day, month, year] = dateStr.split('/');
            const dueDate = new Date(year, month - 1, day); // Mês é 0-indexado
            
            let status, statusText;
            if (dueDate < today) {
                status = "atrasada";
                statusText = "Atrasada";
            } else {
                status = "apagar";
                statusText = "A pagar";
            }

            // 3. Criar o novo item HTML
            const newItem = document.createElement("div");
            newItem.classList.add("card", "expense-item-full");
            newItem.setAttribute("data-status", status);

            // Mapeamento de ícones (pode ser melhorado)
            const iconMap = {
                utilidades: "bolt",
                comunicacao: "wifi",
                educacao: "school",
                alimentacao: "shopping_cart",
                moradia: "night_shelter",
                saude: "favorite", // 'schedule' estava no dashboard, mas 'favorite' está em categorias
                transporte: "directions_car",
                lazer: "celebration",
                outros: "more_horiz"
            };
            const icon = iconMap[categoryValue] || "help_outline"; // Ícone padrão

            // Formata o valor para R$
            const formattedValue = value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

            // HTML interno do novo item
            newItem.innerHTML = `
                <div class="item-main-info">
                    <div class="icon-bg-small purple"><span class="material-icons">${icon}</span></div>
                    <div class="expense-info">
                        <strong>${name}</strong> <span class="tag ${status}">${statusText}</span>
                        <p>${desc}</p>
                    </div>
                </div>
                <div class="item-details">
                    <span><strong>${formattedValue}</strong></span>
                    <span><span class="material-icons">calendar_today</span> Vence em: ${dateStr}</span>
                    <span><span class="tag category">${categoryText}</span></span>
                </div>
                <div class="expense-actions">
                    <div class="paid-info" style="display: none;">
                        <span class="material-icons">check_circle</span>
                        Pago em: ${new Date().toLocaleDateString('pt-BR')}
                    </div>
                    <button class="mark-as-paid-btn">
                        <span class="material-icons">check_circle_outline</span>
                        Marcar como Paga
                    </button>
                </div>
            `;

            // 4. Adicionar o item à lista
            expenseListContainer.prepend(newItem); // Adiciona no topo da lista

            // 5. Fechar modal, limpar formulário e mostrar notificação
            modalOverlay.style.display = "none";
            newExpenseForm.reset();
            showToast("Nova despesa registrada!");
        });
    }

    // --- LÓGICA DE "MARCAR COMO PAGA" (com Event Delegation) ---
    // Esta nova abordagem funciona para itens antigos E novos
    if (expenseListContainer) {
        expenseListContainer.addEventListener("click", (event) => {
            // Verifica se o clique foi no botão ou em algo dentro dele
            const button = event.target.closest(".mark-as-paid-btn");
            
            if (button) {
                const item = button.closest(".expense-item-full");
                const actions = button.closest(".expense-actions");
                
                const paidInfo = actions.querySelector(".paid-info");
                const tag = item.querySelector(".tag"); // Pega a primeira tag (a de status)

                // Esconde o botão e mostra a informação "Pago em"
                button.style.display = "none";
                paidInfo.style.display = "flex";

                // Atualiza a Tag
                tag.classList.remove("apagar", "atrasada");
                tag.classList.add("paga");
                tag.textContent = "Paga";
                
                // Atualiza o data-status do item
                item.setAttribute("data-status", "paga");

                // Mostra a notificação
                showToast("Despesa marcada como paga!");
            }
        });
    }


    // --- LÓGICA DA NOTIFICAÇÃO (TOAST) ---
    const toast = document.getElementById("toast-notification");
    const toastMessage = document.getElementById("toast-message");
    let toastTimer;

    function showToast(message) {
        clearTimeout(toastTimer);
        toastMessage.textContent = message;
        toast.classList.add("show");

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }
});