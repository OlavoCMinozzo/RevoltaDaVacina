  // Seleciona todos os botões de dropdown
  document.querySelectorAll(".dropbtn").forEach(button => {
    button.addEventListener("click", function (event) {
      event.stopPropagation(); // impede o clique de fechar imediatamente

      // Fecha todos os outros dropdowns antes de abrir o atual
      document.querySelectorAll(".dropdown-content").forEach(menu => {
        if (menu !== this.nextElementSibling) {
          menu.classList.remove("show");
        }
      });

      // Alterna apenas o menu desse botão
      this.nextElementSibling.classList.toggle("show");
    });
  });

  // Fecha dropdowns se clicar fora
  window.addEventListener("click", function () {
    document.querySelectorAll(".dropdown-content").forEach(menu => {
      menu.classList.remove("show");
    });
  });