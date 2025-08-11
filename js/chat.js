document.addEventListener("DOMContentLoaded", () => {
  let currentSlide = 0;
  const slides = document.querySelectorAll("#introSlides .slide");
  const slidesContainer = document.getElementById("introSlides");
  const mainContainer = document.querySelector(".main-container");

  // Esconde o chat no início
  mainContainer.style.display = "none";

  // Função para ir para o próximo slide
  function nextSlide() {
    slides[currentSlide].classList.remove("active");
    currentSlide++;

    if (currentSlide < slides.length) {
      slides[currentSlide].classList.add("active");
    } else {
      // Terminou todos os slides
      slidesContainer.style.display = "none";
      mainContainer.style.display = "flex"; // Mostra o chat
    }
  }

  // Clique na imagem do slide para avançar
  slides.forEach(slide => {
    slide.addEventListener("click", nextSlide);
  });

  // Simulando o nome do usuário logado
  const loggedUserName = "ARTISTA123#"; 
  document.getElementById("postUsername").textContent = loggedUserName;

  const newPostBtn = document.getElementById("newPostBtn");
  const postModal = document.getElementById("postModal");

  // Abrir modal ao clicar no "+"
  newPostBtn.addEventListener("click", () => {
    postModal.classList.remove("hidden");
  });

  // Fechar modal
  window.closePostModal = function () {
    postModal.classList.add("hidden");
    document.getElementById("postText").value = "";
    document.getElementById("postImage").value = "";
  };

  // Publicar nova postagem
  window.submitPost = function () {
    const text = document.getElementById("postText").value.trim();
    const file = document.getElementById("postImage").files[0];
    const feed = document.querySelector(".feed");

    if (!text && !file) {
      alert("Digite uma mensagem ou selecione uma imagem.");
      return;
    }

    const post = document.createElement("div");
    post.className = "post";

    const baseHTML = `
      <div class="post-header">
        <i class="fas fa-user-circle profile-icon"></i>
        <span class="username">${loggedUserName}</span>
      </div>
      ${file ? `<div class="post-image"><img /></div>` : ""}
      <div class="post-description">
        <p>${text}</p>
      </div>
      <div class="post-actions">
        <i class="fa-regular fa-comment"></i>
        <i class="fa-solid fa-heart"></i>
        <i class="fa-regular fa-paper-plane"></i>
      </div>
    `;

    post.innerHTML = baseHTML;

    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        post.querySelector("img").src = e.target.result;
        post.querySelector("img").alt = "Nova Postagem";
      };
      reader.readAsDataURL(file);
    }

    const firstPost = feed.querySelector(".post");
    if (firstPost && firstPost.nextSibling) {
      feed.insertBefore(post, firstPost.nextSibling);
    } else {
      feed.appendChild(post);
    }

    closePostModal();
  };

  // Redirecionar para página de perfil
  document.getElementById("profileBtn").addEventListener("click", () => {
    window.location.href = "perfil.html";
  });
});