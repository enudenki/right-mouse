export function runScrollTask(startPos, remainingDistance, onMisclick) {
  return new Promise((resolve) => {
    const container = document.getElementById('task-container');

    const windowEl = document.createElement('div');
    windowEl.className = 'os-window scroll-task-window';
    windowEl.innerHTML = `
      <div class="window-header">File Manager - /Downloads</div>
      <div class="file-list" id="file-list"></div>
    `;
    container.appendChild(windowEl);

    const fileList = document.getElementById('file-list');
    fileList.tabIndex = 0;
    fileList.focus();
    const totalFiles = 60;
    let targetIndex = Math.floor(remainingDistance / 15); 
    if (targetIndex < 10) targetIndex = 10;
    if (targetIndex > totalFiles - 1) targetIndex = totalFiles - 1;

    const junkFiles = ["old_backup_2015.zip", "final_v2_FINAL.docx", "thumbs.db", "untitled_draft.txt", "temp_cache.tmp"];
    const targetFileName = junkFiles[Math.floor(Math.random() * junkFiles.length)];

    for (let i = 0; i < totalFiles; i++) {
      const isTarget = i === targetIndex;
      const fileName = isTarget ? targetFileName : `document_${i + 1}.txt`;
      const icon = isTarget ? '📦' : '📄';

      const fileItem = document.createElement('div');
      fileItem.className = `file-item ${isTarget ? 'target-item' : ''}`;
      fileItem.innerHTML = `
        <div class="file-info">
          <span class="file-icon">${icon}</span>
          <span class="file-name">${fileName}</span>
        </div>
        <button class="delete-btn" data-target="${isTarget}">🗑️</button>
      `;
      fileList.appendChild(fileItem);
    }

    fileList.addEventListener('click', (e) => {
      const btn = e.target.closest('.delete-btn');
      if (!btn) return;

      const isTarget = btn.getAttribute('data-target') === 'true';
      const itemEl = btn.closest('.file-item');

      if (isTarget) {
        container.innerHTML = '';
        resolve({ endPos: { x: e.clientX, y: e.clientY } });
      } else {
        if (onMisclick) onMisclick();
        itemEl.remove();
      }
    });
  });
}
