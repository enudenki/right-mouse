import { startGame, setRounds } from './game.js';
document.addEventListener('DOMContentLoaded', () => {
  const startBtn = document.getElementById('start-btn');
  const roundBtns = document.querySelectorAll('.round-btn');
  const retryBtn = document.getElementById('retry-btn');
  const logo = document.getElementById('logo');
  
  const updateWindowSizeText = () => {
    const texts = document.querySelectorAll('.window-size-text');
    texts.forEach(el => { el.innerText = `${window.innerWidth} x ${window.innerHeight}`; });
  };
  updateWindowSizeText();
  window.addEventListener('resize', updateWindowSizeText);

  const savedRounds = localStorage.getItem('crazyMouseRounds') || '5';
  
  roundBtns.forEach(btn => {
    if (btn.getAttribute('data-rounds') === savedRounds) {
      btn.classList.add('active');
      setRounds(parseInt(savedRounds));
    } else {
      btn.classList.remove('active');
    }
  });

  roundBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      roundBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      const rounds = e.target.getAttribute('data-rounds');
      setRounds(parseInt(rounds));
      localStorage.setItem('crazyMouseRounds', rounds);
    });
  });

  const initGame = async (e) => {
    document.querySelector('.start-container').style.display = 'none';
    const startPos = e ? { x: e.clientX, y: e.clientY } : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    await startGame(startPos);
  };
  startBtn.addEventListener('click', initGame);

  const resetGame = () => location.reload();
  retryBtn.addEventListener('click', resetGame);
  logo.addEventListener('click', resetGame);
  document.addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'r') resetGame(); });
});
