// Confetti + Music Control
window.onload = function() {
  // Launch confetti on load
  confetti({
    particleCount: 200,
    spread: 100,
    origin: { y: 0.6 }
  });
};

function toggleMusic() {
  const audio = document.getElementById('bg-music');
  const button = document.querySelector('.music-toggle');
  
  if (audio.paused) {
    audio.play();
    button.textContent = "🔊";
  } else {
    audio.pause();
    button.textContent = "🔇";
  }
}
