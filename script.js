document.addEventListener("DOMContentLoaded", function () {
  // Pega o elemento onde o conteúdo será mostrado
  var conteudo = document.getElementById("conteudo");

  // Função para mostrar o conteúdo
  function mostrarConteudo(linguagem) {
    if (linguagem === "html") {
      conteudo.innerHTML = "<h2>HTML</h2><p>HTML é a linguagem usada para criar a estrutura das páginas da web.</p><pre>&lt;p&gt;Olá mundo!&lt;/p&gt;</pre>";
    } else if (linguagem === "css") {
      conteudo.innerHTML = "<h2>CSS</h2><p>CSS é usado para estilizar as páginas HTML.</p><pre>p { color: red; }</pre>";
    } else if (linguagem === "js") {
      conteudo.innerHTML = "<h2>JavaScript</h2><p>JavaScript permite adicionar interatividade ao site.</p><pre>console.log('Olá, mundo!');</pre>";
    } else if (linguagem === "python") {
      conteudo.innerHTML = "<h2>Python</h2><p>Python é uma linguagem usada para automação, dados, web e muito mais.</p><pre>print('Olá, mundo!')</pre>";
    }
  }

  // Adiciona evento de clique nos botões
  document.getElementById("btn-html").addEventListener("click", function () {
    mostrarConteudo("html");
  });

  document.getElementById("btn-css").addEventListener("click", function () {
    mostrarConteudo("css");
  });

  document.getElementById("btn-js").addEventListener("click", function () {
    mostrarConteudo("js");
  });

  document.getElementById("btn-python").addEventListener("click", function () {
    mostrarConteudo("python");
  });
});