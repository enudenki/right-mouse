import { getNextPosition } from '../utils.js';

export function runDragTask(startPos, distToTarget, distToTrash, onMisclick) {
  return new Promise((resolve) => {
    const container = document.getElementById('task-container');

    const file = document.createElement('div');
    file.className = 'drag-file';
    file.innerHTML = `<span class="icon">📄</span><span>old_draft.txt</span>`;
    container.appendChild(file);
    const fRect = file.getBoundingClientRect();
    const fTargetPos = getNextPosition(startPos, distToTarget, fRect.width, fRect.height);
    file.style.left = `${fTargetPos.x - fRect.width / 2}px`;
    file.style.top = `${fTargetPos.y - fRect.height / 2}px`;

    const trash = document.createElement('div');
    trash.className = 'drag-trash';
    trash.innerHTML = `<span class="icon">🗑️</span><span>Trash</span>`;
    container.appendChild(trash);
    trash.addEventListener('mousedown', (e) => {
      if (onMisclick) onMisclick();
    });
    const tRect = trash.getBoundingClientRect();
    const tTargetPos = getNextPosition(fTargetPos, distToTrash, tRect.width, tRect.height);
    trash.style.left = `${tTargetPos.x - tRect.width / 2}px`;
    trash.style.top = `${tTargetPos.y - tRect.height / 2}px`;

    let isDragging = false;
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;

    const onMouseDown = (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      initialLeft = parseFloat(file.style.left) || 0;
      initialTop = parseFloat(file.style.top) || 0;
      file.style.zIndex = 1000;
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      file.style.left = `${initialLeft + deltaX}px`;
      file.style.top = `${initialTop + deltaY}px`;

      const fr = file.getBoundingClientRect();
      const tr = trash.getBoundingClientRect();
      if (fr.left < tr.right && fr.right > tr.left && fr.top < tr.bottom && fr.bottom > tr.top) {
        trash.classList.add('ready-to-drop');
      } else {
        trash.classList.remove('ready-to-drop');
      }
    };

    const onMouseUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      file.style.zIndex = '';
      
      const fr = file.getBoundingClientRect();
      const tr = trash.getBoundingClientRect();
      
      if (fr.left < tr.right && fr.right > tr.left && fr.top < tr.bottom && fr.bottom > tr.top) {
        container.innerHTML = '';
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        resolve({ x: e.clientX, y: e.clientY });
      } else {
        trash.classList.remove('ready-to-drop');
        if (onMisclick) onMisclick();
      }
    };

    file.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  });
}
