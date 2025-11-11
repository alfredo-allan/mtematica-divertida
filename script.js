// 3. Lógica JavaScript para Correção e Feedback

const exercises = [
  // Adição
  { id: 1, text: "3555 + 2492 =", answer: 6047, operator: "+" },
  { id: 2, text: "4999 + 3666 =", answer: 8665, operator: "+" },
  { id: 3, text: "10442 + 6676 =", answer: 17118, operator: "+" },
  { id: 4, text: "4433 + 2222 =", answer: 6655, operator: "+" },
  // Subtração (Valores Corrigidos conforme o pedido)
  { id: 5, text: "2566 - 1436 =", answer: 1130, operator: "-" }, // CORRIGIDO
  { id: 6, text: "10000 - 6442 =", answer: 3558, operator: "-" },
  { id: 7, text: "58787 - 39898 =", answer: 18889, operator: "-" }, // CORRIGIDO
  { id: 8, text: "1442 - 1222 =", answer: 220, operator: "-" },
  // Multiplicação
  { id: 9, text: "8896 x 9 =", answer: 80064, operator: "x" },
  { id: 10, text: "1742 x 3 =", answer: 5226, operator: "x" },
  { id: 11, text: "4456 x 4 =", answer: 17824, operator: "x" },
  { id: 12, text: "7443 x 5 =", answer: 37215, operator: "x" },
  // Divisão (Novas Contas)
  { id: 13, text: "2245 / 5 =", answer: 449, operator: "/" },
  { id: 14, text: "5688 / 4 =", answer: 1422, operator: "/" },
  { id: 15, text: "4935 / 3 =", answer: 1645, operator: "/" },
];

const practiceBody = document.getElementById("practice-exercises");
const freeOperatorDisplay = document.getElementById("free-operator-display");
const selectedOperatorInput = document.getElementById("selected-operator");

// --- Funções Comuns ---

// Função auxiliar para obter o símbolo do operador
function getOperatorSymbol(op) {
  switch (op) {
    case "+":
      return "+";
    case "-":
      return "–"; // Traço longo para subtrair
    case "x":
      return "×"; // Símbolo de multiplicação
    case "/":
      return "÷"; // Símbolo de divisão
    default:
      return "?";
  }
}

// Função de Correção e Dicas
function checkAnswer(inputElement) {
  const id = parseInt(inputElement.getAttribute("data-exercise-id"));
  // Usamos parseFloat para garantir que a divisão seja aceita, mas esperamos um inteiro
  const userAnswer = parseFloat(
    inputElement.value.replace(/\./g, "").replace(/,/g, "")
  );
  const exercise = exercises.find((ex) => ex.id === id);
  const feedbackDiv = document.getElementById(`feedback-${id}`);

  if (inputElement.value.trim() === "") {
    feedbackDiv.className = "feedback-container feedback-empty";
    feedbackDiv.innerHTML = "Aguardando...";
    return;
  }

  // A resposta deve ser um número inteiro para estas contas
  if (userAnswer === exercise.answer) {
    feedbackDiv.className = "feedback-container feedback-correct";
    feedbackDiv.innerHTML =
      '<i class="bi bi-check-circle-fill me-1"></i> **Certo!**';
  } else {
    feedbackDiv.className = "feedback-container feedback-incorrect";

    let hint = "";
    switch (exercise.operator) {
      case "+":
        hint = 'Lembre-se de "subir" o número (vai um)!';
        break;
      case "-":
        hint = 'Precisa "pedir emprestado" na próxima coluna?';
        break;
      case "x":
        hint = "Comece a multiplicar pela unidade (o último número)!";
        break;
      case "/":
        hint = "Comece a dividir pela esquerda (o primeiro número)!";
        break;
      default:
        hint = "Tente novamente! Revise o cálculo.";
    }
    feedbackDiv.innerHTML = `<i class="bi bi-x-circle-fill me-1"></i> **Errado!** (${hint})`;
  }
}

// --- Lógica para Exercícios Estruturados ---

// Função que cria as linhas da tabela dinamicamente
function renderExercises() {
  practiceBody.innerHTML = "";
  exercises.forEach((exercise) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${exercise.id}</td>
            <td class="fw-bold">${exercise.text}</td>
            <td>
                <input type="number" 
                       class="form-control form-control-answer" 
                       id="ans-${exercise.id}" 
                       data-exercise-id="${exercise.id}" 
                       oninput="checkAnswer(this)"
                       placeholder="Resposta Aqui">
            </td>
            <td>
                <div id="feedback-${exercise.id}" class="feedback-container feedback-empty">
                    Aguardando...
                </div>
            </td>
        `;
    practiceBody.appendChild(row);
  });
}

// --- Lógica para Caixa Livre ---

// 1. Seleção do Operador
document.querySelectorAll(".btn-op").forEach((button) => {
  button.addEventListener("click", function () {
    // Remove a classe 'active' de todos os botões
    document
      .querySelectorAll(".btn-op")
      .forEach((btn) => btn.classList.remove("active"));
    // Adiciona 'active' ao botão clicado
    this.classList.add("active");

    const op = this.getAttribute("data-op");
    const symbol = getOperatorSymbol(op);

    // Atualiza a visualização do símbolo e o valor oculto
    freeOperatorDisplay.textContent = symbol;
    selectedOperatorInput.value = op;

    // Limpa o feedback ao mudar a operação
    const freeFeedback = document.getElementById("free-feedback");
    freeFeedback.className = "feedback-container feedback-empty";
    freeFeedback.innerHTML = `Pronto para ${
      op === "+"
        ? "Somar"
        : op === "-"
        ? "Subtrair"
        : op === "x"
        ? "Multiplicar"
        : "Dividir"
    }!`;
  });
});

// 2. Cálculo Seguro
function safeCalculate(num1, num2, operator) {
  if (isNaN(num1) || isNaN(num2)) return null;

  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "x":
      return num1 * num2;
    case "/":
      // Para divisão, checa se é divisível para esperar um resultado inteiro
      if (num2 === 0) return "Divisão por zero!";
      // Usamos Math.round para evitar problemas com floats na checagem simples
      return Math.round(num1 / num2);
    default:
      return null;
  }
}

// 3. Checagem da Caixa Livre
function checkFreeBox() {
  const num1 = parseInt(document.getElementById("free-num1").value);
  const num2 = parseInt(document.getElementById("free-num2").value);
  const userAnswer = parseInt(document.getElementById("free-answer").value);
  const operator = document.getElementById("selected-operator").value;
  const feedbackDiv = document.getElementById("free-feedback");

  // Validação básica
  if (isNaN(num1) || isNaN(num2) || isNaN(userAnswer)) {
    feedbackDiv.className = "feedback-container feedback-incorrect";
    feedbackDiv.innerHTML =
      '<i class="bi bi-x-circle-fill me-1"></i> Preencha todos os números e a resposta!';
    return;
  }

  // Calcula a resposta correta
  const correctAnswer = safeCalculate(num1, num2, operator);

  if (correctAnswer === "Divisão por zero!") {
    feedbackDiv.className = "feedback-container feedback-incorrect";
    feedbackDiv.innerHTML =
      '<i class="bi bi-x-circle-fill me-1"></i> Não podemos dividir por zero!';
    return;
  }

  if (userAnswer === correctAnswer) {
    feedbackDiv.className = "feedback-container feedback-correct";
    feedbackDiv.innerHTML =
      '<i class="bi bi-check-circle-fill me-1"></i> **Parabéns!** Acertou em cheio!';
  } else {
    feedbackDiv.className = "feedback-container feedback-incorrect";

    let hint = "";
    switch (operator) {
      case "+":
        hint = 'Lembre-se de "subir" o número!';
        break;
      case "-":
        hint = 'Cuidado com o "pedido emprestado".';
        break;
      case "x":
        hint = "Multiplique o de baixo por cada número de cima.";
        break;
      case "/":
        hint = "Quantas vezes o de baixo cabe no de cima?";
        break;
      default:
        hint = "Revise o cálculo!";
    }
    feedbackDiv.innerHTML = `<i class="bi bi-x-circle-fill me-1"></i> **Incorreto!** Dica: ${hint}`;
  }
}

// Inicializa a renderização dos exercícios e tooltips do Bootstrap
document.addEventListener("DOMContentLoaded", () => {
  renderExercises();

  // Inicializa Tooltips do Bootstrap
  const tooltipTriggerList = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]'
  );
  const tooltipList = [...tooltipTriggerList].map(
    (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
  );
});

// Inicializa a renderização dos exercícios, tooltips e o Modal
document.addEventListener("DOMContentLoaded", () => {
  renderExercises();

  // Inicializa Tooltips do Bootstrap
  const tooltipTriggerList = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]'
  );
  const tooltipList = [...tooltipTriggerList].map(
    (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
  );

  // 🍒 Cereja do Bolo: Mostrar o Modal Dedicatório automaticamente
  const myModal = new bootstrap.Modal(
    document.getElementById("dedicationModal")
  );
  myModal.show();
});
