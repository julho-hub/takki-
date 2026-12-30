const $ = id => document.getElementById(id);
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

function mostrar(cat) {
  $("itens").replaceChildren(...CARDAPIO[cat].map((linha, n) => {
    const [nome, preco, desc] = linha.split("|");
    const li = document.createElement("li");
    li.style.animationDelay = Math.min(n, 12) * 45 + "ms";
    li.innerHTML = `<div><h3>${nome}</h3>${desc ? `<p>${desc}</p>` : ""}</div><span>R$ ${preco}</span>`;
    return li;
  }));
  for (const b of $("filtros").children) b.setAttribute("aria-pressed", b.textContent === cat);
}

$("filtros").append(...Object.keys(CARDAPIO).map(cat => {
  const b = document.createElement("button");
  b.textContent = cat;
  b.onclick = () => mostrar(cat);
  return b;
}));
mostrar("Combinados");

// Conta o preço do rodízio até o valor final
function contar(el) {
  const fim = +el.dataset.valor, inicio = performance.now();
  requestAnimationFrame(function passo(t) {
    const p = Math.min(Math.max((t - inicio) / 1200, 0), 1);
    el.textContent = "R$ " + (fim * (1 - (1 - p) ** 3)).toFixed(2).replace(".", ",");
    if (p < 1) requestAnimationFrame(passo);
  });
}

if (!calmo && "IntersectionObserver" in window) {
  document.documentElement.classList.add("anima");
  const olho = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visivel");
    e.target.querySelectorAll("[data-valor]").forEach(contar);
    olho.unobserve(e.target);
  }), { threshold: .15 });
  document.querySelectorAll(".surge").forEach(el => olho.observe(el));
}
