document.getElementById("form-notas").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const nota1 = parseFloat(document.getElementById("nota1").value);
  const nota2 = parseFloat(document.getElementById("nota2").value);
  const nota3 = parseFloat(document.getElementById("nota3").value);

  // Validações
  if (nome === "") {
    alert("Por favor, insira o nome do aluno.");
    return;
  }

  if (
    isNaN(nota1) || nota1 < 0 || nota1 > 10 ||
    isNaN(nota2) || nota2 < 0 || nota2 > 10 ||
    isNaN(nota3) || nota3 < 0 || nota3 > 10
  ) {
    alert("As notas devem ser números entre 0 e 10.");
    return;
  }

  const media = ((nota1 + nota2 + nota3) / 3).toFixed(2);
  const status = media >= 7 ? "Aprovado" : "Reprovado";

  const tabela = document.getElementById("tabela-alunos").querySelector("tbody");
  const novaLinha = tabela.insertRow();

  novaLinha.innerHTML = `
    <td>${nome}</td>
    <td>${nota1}</td>
    <td>${nota2}</td>
    <td>${nota3}</td>
    <td>${media}</td>
    <td class="${status.toLowerCase()}">${status}</td>
  `;

  document.getElementById("formNotas").reset();
});

const tabela = document.getElementById("tabela-alunos");
const corpoTabela = tabela.querySelector("tbody");
const novaLinha = corpoTabela.insertRow();

novaLinha.innerHTML = `
  <td>Nome: ${nome}</td>
  <td>Nota1: ${nota1}</td>
  <td>Nota2: ${nota2}</td>
  <td>Nota3: ${nota3}</td>
  <td>Média: ${media}</td>
  <td class="${status.toLowerCase()}">${status}</td>
`;

tabela.style.display = "table";

// Limpar o formulário
document.getElementById("form-notas").reset();