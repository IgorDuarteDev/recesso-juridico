// Datas do recesso
const recessStart = new Date("December 20, 2025 00:00:00").getTime();
const recessEnd = new Date("January 6, 2026 00:00:00").getTime();

// Calcula a data de início do ano (para a barra de progresso)
const yearStart = new Date("January 1, 2025 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = recessStart - now;

  const countdownEl = document.getElementById("countdown");
  const progressBar = document.getElementById("progress-bar");

  if (distance < 0 && now < recessEnd) {
    countdownEl.innerHTML = "🎉 O recesso jurídico está acontecendo!";
  } else if (now >= recessEnd) {
    countdownEl.innerHTML = "✅ O recesso jurídico terminou.";
  } else {
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `${days} dias, ${hours}h ${minutes}m ${seconds}s`;
  }

  // Atualiza barra de progresso do ano até o início do recesso
  const progress = ((now - yearStart) / (recessStart - yearStart)) * 100;
  progressBar.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;
}

setInterval(updateCountdown, 1000);
updateCountdown();
