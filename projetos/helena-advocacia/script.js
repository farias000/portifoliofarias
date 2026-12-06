(function () {
  var NUMERO = '5511999999999'; // trocar pelo WhatsApp real do cliente

  var topo = document.getElementById('topo');
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');

  function rolagem() { topo.classList.toggle('solido', window.scrollY > 40); }
  window.addEventListener('scroll', rolagem, { passive: true });
  rolagem();

  btn.addEventListener('click', function () {
    var aberto = menu.classList.toggle('aberto');
    btn.setAttribute('aria-expanded', aberto);
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('aberto');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  var itens = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    itens.forEach(function (i) { io.observe(i); });
  } else {
    itens.forEach(function (i) { i.classList.add('on'); });
  }

  document.getElementById('ano').textContent = new Date().getFullYear();

  var form = document.getElementById('form');
  var aviso = document.getElementById('aviso');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var nome = f.nome.value.trim(), tel = f.tel.value.trim();
    if (!nome || tel.replace(/\D/g, '').length < 10) {
      aviso.textContent = 'Informe seu nome e um telefone válido com DDD.';
      return;
    }
    aviso.textContent = '';
    var texto = 'Olá, meu nome é ' + nome + '.\nTelefone: ' + tel +
      '\nAssunto: ' + f.assunto.value +
      (f.msg.value.trim() ? '\nMensagem: ' + f.msg.value.trim() : '');
    window.open('https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
  });
})();
