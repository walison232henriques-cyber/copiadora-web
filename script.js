function calcular() {
  const preco = parseFloat(document.getElementById("servico").value);
  const paginas = parseInt(document.getElementById("paginas").value);
  const adicional = parseFloat(document.getElementById("adicional").value);

  if (!paginas || paginas <= 0 || paginas > 20000) {
    document.getElementById("resultado").innerText = "Digite uma quantidade de páginas entre 1 e 20000.";
    return;
  }

  let desconto = 0;
  if (paginas >= 20 && paginas < 200) {
    desconto = 0.15;
  } else if (paginas >= 200 && paginas < 2000) {
    desconto = 0.20;
  } else if (paginas >= 2000) {
    desconto = 0.25;
  }

  const total = preco * paginas * (1 - desconto) + adicional;

  document.getElementById("resultado").innerText =
    "Total: R$ " + total.toFixed(2).replace(".", ",") +
    " | Desconto: " + (desconto * 100) + "%";
}