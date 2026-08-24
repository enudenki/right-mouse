import { getNextPosition } from '../utils.js';
export function runClickTask(startPos, targetDistance) {
  return new Promise((resolve) => {
    const container = document.getElementById('task-container');
    const dialog = document.createElement('div');
    dialog.className = 'os-window os-dialog';
    dialog.innerHTML = `<div class="window-header">System Alert</div><div class="dialog-body">Please confirm to proceed.</div><div class="dialog-btn-container"><button id="dialog-ok">OK</button></div>`;
    container.appendChild(dialog);
    const rect = dialog.getBoundingClientRect();    
    const targetPos = getNextPosition(startPos, targetDistance, rect.width, rect.height);
    const okBtnOffsetX = rect.width - 40;
    const okBtnOffsetY = rect.height - 25;
    dialog.style.left = `${targetPos.x - okBtnOffsetX}px`;
    dialog.style.top = `${targetPos.y - okBtnOffsetY}px`;
    document.getElementById('dialog-ok').addEventListener('click', (e) => {
      container.innerHTML = ''; resolve({ x: e.clientX, y: e.clientY });
    });
  });
}
