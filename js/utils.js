export function getNextPosition(startPos, distance, elemWidth, elemHeight) {
  const padding = 20;
  const minX = padding + elemWidth;
  const minY = 80 + padding + elemHeight;
  const maxX = window.innerWidth - padding - elemWidth;
  const maxY = window.innerHeight - padding - elemHeight;

  for (let i = 0; i < 50; i++) {
    const angle = Math.random() * Math.PI * 2;
    const x = startPos.x + distance * Math.cos(angle);
    const y = startPos.y + distance * Math.sin(angle);
    
    if (x >= minX && x <= maxX && y >= minY && y <= maxY) {
      return { x, y };
    }
  }
  
  return { 
    x: minX + Math.random() * (maxX - minX), 
    y: minY + Math.random() * (maxY - minY) 
  };
}
