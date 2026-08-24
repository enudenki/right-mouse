import { runClickTask } from './tasks/click.js';
import { runDragTask } from './tasks/drag.js';
import { runScrollTask } from './tasks/scroll.js';

let totalRounds = 5;

export function setRounds(rounds) {
  totalRounds = rounds;
}

export async function startGame(startPos) {
  const state = { startTime: performance.now(), misclicks: 0, currentPos: startPos };
  const misclickCounterEl = document.getElementById('misclick-counter');
  const flashOverlay = document.getElementById('flash-overlay');
  const taskNameEl = document.getElementById('current-task-name');

  const registerMisclick = () => {
    state.misclicks++;
    misclickCounterEl.innerText = state.misclicks;
    flashOverlay.classList.add('flash-active');
    misclickCounterEl.classList.remove('shake-animation');
    void misclickCounterEl.offsetWidth;
    misclickCounterEl.classList.add('shake-animation');
    setTimeout(() => { flashOverlay.classList.remove('flash-active'); }, 100);
  };

  const misclickListener = (e) => { if (e.target.id === 'desktop') registerMisclick(); };
  document.getElementById('desktop').addEventListener('mousedown', misclickListener);

  const totalTasks = totalRounds * 3;
  let completedTasks = 0;

  const updateProgress = () => {
    completedTasks++;
    const counterEl = document.getElementById('progress-counter');
    counterEl.innerText = `${completedTasks}/${totalTasks}`;
    counterEl.classList.remove('pop-animation');
    void counterEl.offsetWidth;
    counterEl.classList.add('pop-animation');
  };

  document.getElementById('progress-counter').innerText = `1/${totalTasks}`;
  document.getElementById('misclick-counter').innerText = `0`;

  try {
    taskNameEl.innerText = '1) Click Test';
    for (let i = 0; i < totalRounds; i++) {
      state.currentPos = await runClickTask(state.currentPos, 250);
      updateProgress();
    }
    
    taskNameEl.innerText = '2) Drag & Drop';
    for (let i = 0; i < totalRounds; i++) {
      state.currentPos = await runDragTask(state.currentPos, 200, 350, registerMisclick);
      updateProgress();
    }
    
    taskNameEl.innerText = '3) Scroll Test';
    for (let i = 0; i < totalRounds; i++) {
      state.currentPos = await runScrollTask(state.currentPos, 500, registerMisclick);
      if (i < totalRounds - 1) updateProgress();
    }
    updateProgress();

    const endTime = performance.now();
    const timeTaken = (endTime - state.startTime) / 1000;
    taskNameEl.innerText = 'Finished';
    showResult(timeTaken, state.misclicks, totalTasks);

  } finally {
    document.getElementById('desktop').removeEventListener('mousedown', misclickListener);
  }
}

function showResult(time, misclicks, totalTasks) {
  const desktop = document.getElementById('desktop');
  const resultScreen = document.getElementById('result-screen');
  desktop.style.display = 'none';
  resultScreen.style.display = 'flex';

  const penaltyTime = misclicks * 1.0;
  const finalTime = time + penaltyTime;
  const timePerTask = finalTime / totalTasks;
  const accuracy = Math.max(0, 100 - (misclicks / totalTasks) * 100).toFixed(1);

  let rank = "C (Beginner)";
  if (timePerTask < 0.9 && misclicks === 0) rank = "SSS (Aimbot)";
  else if (timePerTask < 1.1) rank = "S (Mouse God)";
  else if (timePerTask < 1.4) rank = "A (Professional)";
  else if (timePerTask < 1.8) rank = "B (Average User)";

  document.getElementById('result-rank').innerText = `Rank: ${rank}`;
  document.getElementById('result-time').innerText = time.toFixed(2);
  document.getElementById('result-accuracy').innerText = accuracy;
  document.getElementById('result-misclicks').innerText = misclicks;
}
