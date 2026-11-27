// Funcionalidade 22: Filtro de números pares.
// Retorna somente os números inteiros pares de uma lista.
// Política: lista vazia retorna []; zero e negativos pares são aceitos;
// decimais, strings e itens não numéricos são rejeitados com Error.

const implemented = true;

function execute(input) {
  const { valores } = input || {};

  if (!Array.isArray(valores) || !valores.every(Number.isInteger)) {
    throw new Error("Informe um array de números inteiros.");
  }

  return { pares: valores.filter((n) => n % 2 === 0) };
}

module.exports = {
  id: 22,
  name: "Filtro de números pares",
  description: "Retorna somente os números pares de uma lista.",
  implemented,
  execute
};