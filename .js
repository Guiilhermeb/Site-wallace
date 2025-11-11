// Espera o HMTL carregar antes de executar o script
document.addEventListener("DOMContentLoaded", function() {
  
  // 💞 Contador do amor
  // Ajustado para 3 meses exatos (10 de Agosto de 2025)
  const startDate = new Date("2025-08-10T00:00:00"); 
  const counter = document.getElementById("loveCounter");

  function updateLoveCounter() {
    const now = new Date();
    const diff = now - startDate; // Diferença total em milissegundos

    if (diff < 0) {
      counter.textContent = "A contagem ainda não começou... 💙";
      return;
    }

    // LÓGICA REFEITA:
    // 1. Calcula o total de cada unidade
    const totalSeconds = Math.floor(diff / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);

    // 2. Usa o módulo (%) para pegar o "resto" de cada unidade
    const remainingSeconds = totalSeconds % 60;
    const remainingMinutes = totalMinutes % 60;
    const remainingHours = totalHours % 24;

    // 3. Exibe o resultado. É mais robusto exibir o total de dias
    //    do que tentar calcular meses (que têm durações diferentes)
    counter.textContent = 
      `Estamos juntos há ${totalDays} dias, ${remainingHours} horas, ` +
      `${remainingMinutes} minutos e ${remainingSeconds} segundos 💞`;
  }

  // Inicia o contador
  setInterval(updateLoveCounter, 1000);
  updateLoveCounter(); // Chama uma vez logo ao carregar

  // 💙 Corações flutuando
  const floatingHearts = document.querySelector('.floating-hearts');

  function createHeart() {
    if (!floatingHearts) return; // Garante que o elemento existe

    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    heart.style.left = Math.random() * 100 + '%';
    // Duração da animação variada para parecer mais aleatório
    heart.style.animationDuration = (6 + Math.random() * 4) + 's'; 
    
    floatingHearts.appendChild(heart);

    // Remove o coração da DOM depois que a animação termina (10s)
    setTimeout(() => {
      heart.remove();
    }, 10000); 
  }

  // Cria um coração novo a cada 600ms
  setInterval(createHeart, 600);

  // ❌ O bloco de <style> que estava aqui foi REMOVIDO
  // e movido para o arquivo style.css

});
// Espera o HMTL carregar antes de executar o script
document.addEventListener("DOMContentLoaded", function() {
  
  // ... (todo o seu código do contador e dos corações) ...


  // -------------------------------------------
  // 🎵 NOVO CÓDIGO - CONTROLE DE MÚSICA
  // -------------------------------------------
  const audio = document.getElementById("background-music");
  const toggleBtn = document.getElementById("music-toggle");

  if (audio && toggleBtn) {
    // Define o volume inicial baixo (10%)
    audio.volume = 0.1;

    // Adiciona o "escutador" de clique no botão
    toggleBtn.addEventListener("click", function() {
      if (audio.paused) {
        // Se estiver pausado, toca a música
        audio.play();
        toggleBtn.textContent = "⏸️"; // Muda o ícone
        toggleBtn.classList.remove("pulsing"); // Para de pulsar
        toggleBtn.setAttribute("aria-label", "Pausar música");
      } else {
        // Se estiver tocando, pausa a música
        audio.pause();
        toggleBtn.textContent = "🎧"; // Muda o ícone
        toggleBtn.classList.add("pulsing"); // Volta a pulsar
        toggleBtn.setAttribute("aria-label", "Ligar música");
      }
    });
  }
});