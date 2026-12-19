const player = document.getElementById('player');
function leaveOverlay() {
  player.classList.remove('expanded');
  document.documentElement.style.overflow = '';
}
async function toggleGame() {
  if (document.fullscreenElement) return document.exitFullscreen();
  if (player.classList.contains('expanded')) return leaveOverlay();
  try {
    await player.requestFullscreen();
  } catch {
    player.classList.add('expanded');
    document.documentElement.style.overflow = 'hidden';
  }
  player.querySelector('iframe').focus();
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && player.classList.contains('expanded')) leaveOverlay();
});
