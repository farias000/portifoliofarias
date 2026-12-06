(function () {
  var P = window.PROJETOS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // números da abertura vêm da lista
  $('#qtd').textContent = 'Ver os ' + P.length + ' projetos';
  var segs = [];
  P.forEach(function (p) { if (segs.indexOf(p.seg) === -1) segs.push(p.seg); });
  var fatos = document.querySelectorAll('.fatos dt');
  fatos[0].textContent = P.length;
  fatos[1].textContent = segs.length;

  // celular da abertura: troca de site a cada 2,6 s
  var tela = $('#tela'), legenda = $('#legenda');
  var vitrine = P.slice(0, 8);
  tela.innerHTML = vitrine.map(function (p, i) {
    return '<img src="assets/shots/' + p.slug + '-m.webp" alt="" ' + (i ? 'loading="lazy"' : 'fetchpriority="high"') + '>';
  }).join('');
  var fotos = tela.querySelectorAll('img'), atual = 0;
  function mostra(i) {
    fotos[atual].classList.remove('on');
    atual = i; fotos[atual].classList.add('on');
    legenda.innerHTML = '<b>' + esc(vitrine[i].nome) + '</b> · ' + esc(vitrine[i].seg);
  }
  mostra(0);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(function () { if (!document.hidden) mostra((atual + 1) % fotos.length); }, 2600);
  }

  // grade de projetos com filtro por segmento
  var filtros = $('#filtros'), grade = $('#grade');
  filtros.innerHTML = '<button type="button" aria-pressed="true" data-s="">Todos<span>' + P.length + '</span></button>' +
    segs.map(function (s) {
      var n = P.filter(function (p) { return p.seg === s; }).length;
      return '<button type="button" aria-pressed="false" data-s="' + esc(s) + '">' + esc(s) + '<span>' + n + '</span></button>';
    }).join('');

  function desenha(seg) {
    var lista = P.filter(function (p) { return !seg || p.seg === seg; });
    grade.innerHTML = lista.map(function (p, i) {
      var url = 'projetos/' + p.slug + '/';
      var largo = (!seg && i === 0) || (lista.length % 2 === (seg ? 1 : 0) && i === lista.length - 1 && lista.length > 1);
      return '<article class="proj' + (largo ? ' largo' : '') + '">' +
        '<a class="janela" href="' + url + '" aria-label="Abrir o site ' + esc(p.nome) + '">' +
          '<div class="barra"><i></i><i></i><i></i><span>' + esc(p.ar ? p.ar.replace('https://', '') : 'coddersmfm / ' + p.slug) + '</span></div>' +
          '<img src="assets/shots/' + p.slug + '-d.webp" alt="Página inicial do site ' + esc(p.nome) + '" loading="lazy">' +
        '</a>' +
        '<div class="info"><span class="seg">' + esc(p.seg) + '</span><h3>' + esc(p.nome) + '</h3>' +
        '<span class="local">' + esc(p.local) + '</span><p class="feito">' + esc(p.feito) + '</p>' +
        '<div class="links"><a href="' + url + '">Abrir o site</a>' +
        (p.ar ? '<a class="ar" href="' + p.ar + '" target="_blank" rel="noopener">Versão no ar</a>' : '') + '</div></div>' +
      '</article>';
    }).join('');
  }
  filtros.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    filtros.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    desenha(b.dataset.s);
  });
  desenha('');

  // formulário de contato (EmailJS)
  var form = $('#form'), aviso = $('#aviso'), enviar = $('#enviar'), ocupado = false;
  function diz(t, tipo) { aviso.textContent = t; aviso.className = 'aviso ' + (tipo || ''); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (ocupado || form.website.value) return;
    var ok = true;
    ['user_name', 'user_email', 'message'].forEach(function (k) {
      var el = form.elements[k], v = el.value.trim();
      var bom = v && (k !== 'user_email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
      el.setAttribute('aria-invalid', !bom);
      if (!bom && ok) { el.focus(); ok = false; }
    });
    if (!ok) { diz('Confira os campos marcados: nome, e-mail válido e mensagem.', 'erro'); return; }
    if (!window.emailjs) { diz('O envio não carregou. Chame a gente no Instagram @coddersmfm.', 'erro'); return; }
    ocupado = true; enviar.disabled = true; enviar.textContent = 'Enviando…'; diz('');
    emailjs.init({ publicKey: '36T7VNyirt1hZTTBu' });
    emailjs.sendForm('service_l0ya08z', 'template_yfd44me', form).then(function () {
      diz('Mensagem enviada. Respondemos em até 24 horas úteis.', 'ok'); form.reset();
    }, function () {
      diz('Não foi possível enviar agora. Tente de novo ou chame no Instagram @coddersmfm.', 'erro');
    }).then(function () { ocupado = false; enviar.disabled = false; enviar.textContent = 'Enviar mensagem'; });
  });

  $('#ano').textContent = new Date().getFullYear();
})();
