/* Calculadora ilustrativa da home: clientes × mensalidade = renda mensal */
(() => {
  const cli = document.getElementById('g-cli'), preco = document.getElementById('g-preco');
  if (!cli || !preco) return;
  const brl = n => 'R$ ' + n.toLocaleString('pt-BR');
  const total = document.getElementById('g-total'), bar = document.getElementById('g-bar'), conta = document.getElementById('g-conta');
  const max = +cli.max * +preco.max;
  const pinta = el => el.style.setProperty('--v', ((el.value - el.min) / (el.max - el.min) * 100) + '%');
  const calc = () => {
    const c = +cli.value, p = +preco.value, t = c * p;
    document.getElementById('g-cli-v').textContent = c;
    document.getElementById('g-preco-v').textContent = brl(p);
    total.firstChild.nodeValue = brl(t);
    bar.style.setProperty('--p', Math.max(.04, t / max).toFixed(3));
    conta.textContent = c + (c === 1 ? ' cliente' : ' clientes') + ' × ' + brl(p) + ' por mês';
    pinta(cli); pinta(preco);
  };
  cli.addEventListener('input', calc); preco.addEventListener('input', calc);
  calc();
})();
