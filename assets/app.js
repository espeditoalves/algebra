// Protege trechos de LaTeX ($...$ e $$...$$) antes do parser de Markdown rodar,
// para que underscores/asteriscos dentro das fórmulas não sejam interpretados
// como ênfase/markdown. Restaura o LaTeX original depois, para o MathJax processar.
function protectMath(md) {
  const store = [];
  let out = md.replace(/\$\$[\s\S]+?\$\$/g, (m) => {
    store.push(m);
    return `%%%MATHBLOCK${store.length - 1}%%%`;
  });
  out = out.replace(/\$[^\$\n]+?\$/g, (m) => {
    store.push(m);
    return `%%%MATHBLOCK${store.length - 1}%%%`;
  });
  return { out, store };
}

function restoreMath(html, store) {
  return html.replace(/%%%MATHBLOCK(\d+)%%%/g, (_, i) => store[parseInt(i, 10)]);
}

async function renderMarkdownInto(el, mdPath) {
  el.innerHTML = '<p class="loading">Carregando…</p>';
  try {
    const res = await fetch(mdPath);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = await res.text();
    const { out, store } = protectMath(raw);
    let html = marked.parse(out, { gfm: true, breaks: false });
    html = restoreMath(html, store);
    el.innerHTML = html;

    const h1 = el.querySelector('h1');
    if (h1) document.title = h1.textContent.trim() + ' — MAT0231';

    if (window.MathJax && window.MathJax.typesetPromise) {
      await window.MathJax.typesetPromise([el]);
    }
  } catch (err) {
    el.innerHTML = `<p class="loading">Não foi possível carregar <code>${mdPath}</code> (${err.message}).</p>`;
  }
}
