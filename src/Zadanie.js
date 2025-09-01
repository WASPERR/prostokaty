import React, { useRef, useEffect, useState } from "react";

function SpiralRectangles() {
  const canvasRef = useRef(null);
  const [rectangles, setRectangles] = useState(25);
  const [shift, setShift] = useState(0.9);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

let points = [
  { x: 0, y: 0 },                      // lewy górny
  { x: canvas.width, y: 0 },           // prawy górny
  { x: canvas.width, y:canvas.height }, // prawy dolny
  { x: 0, y: canvas.height }           // lewy dolny
];


    for (let i = 0; i < rectangles; i++) {

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let j = 1; j < points.length; j++) {
        ctx.lineTo(points[j].x, points[j].y);
      }
      ctx.closePath();
      ctx.stroke();

      
      points = points.map((p, idx, arr) => {
        const next = arr[(idx + 1) % arr.length];
        return {
          x: p.x + (next.x - p.x) * shift,
          y: p.y + (next.y - p.y) * shift
        };
      });
    }
  }, [rectangles, shift]);

  return (
    <div>
      <canvas ref={canvasRef} width={500} height={700} style={{ border: "2px solid black" }} />
      <div style={{ marginTop: "10px" }}>
        <label htmlFor="rectanglesnumb">Ilość Prostokątów</label>
          <input id="rectanglesnumb" type="number"
            value={rectangles}
            onChange={(e) => setRectangles(e.target.value)}
          />
        <br />
          <label htmlFor="rotation">Pochylenie: (0.01-0.99)</label>
          <input id="rotation" type="number" step="0.1" min="0.01"max="0.99"
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
          />

      </div>
    </div>
  );
}
export default SpiralRectangles;