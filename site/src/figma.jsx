import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// Every PNG/JPG/WEBP dropped into src/assets/figma/<project>/ is picked up at build time.
const FILES = import.meta.glob('./assets/figma/*/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
});
const framesFor = (folder) =>
  Object.keys(FILES)
    .filter((k) => k.startsWith(`./assets/figma/${folder}/`))
    .sort()
    .map((k) => FILES[k]);

/**
 * Shows every image in the project's figma folder as a draggable rail of
 * real design frames; renders nothing until images exist.
 */
export function FigmaRail({ folder, name, height = 300 }) {
  const files = framesFor(folder);
  const [zoom, setZoom] = useState(null);
  const rail = useRef(null);
  const drag = useRef(null);

  if (files.length === 0) return null;

  const down = (e) => {
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, moved: false };
    rail.current.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    rail.current.scrollLeft = d.left - dx;
  };
  const up = () => {
    setTimeout(() => { drag.current = null; }, 0);
  };

  return (
    <>
      <div
        ref={rail}
        className="rail"
        style={{ height }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        {files.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${name} design, frame ${i + 1}`}
            draggable={false}
            style={{ height, width: 'auto', borderRadius: 6, cursor: 'pointer', flexShrink: 0 }}
            onClick={() => { if (!drag.current?.moved) setZoom(src); }}
          />
        ))}
      </div>
      {zoom && <ImageDialog src={zoom} onClose={() => setZoom(null)} />}
    </>
  );
}

/** Dialog with a pan/zoom image (Flutter InteractiveViewer: 0.8x–2.5x). */
function ImageDialog({ src, onClose }) {
  const [s, setS] = useState(1);
  const [p, setP] = useState({ x: 0, y: 0 });
  const pan = useRef(null);
  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  return createPortal(
    <div className="dialog" onClick={onClose}>
      <img
        src={src}
        alt=""
        draggable={false}
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => setS((v) => Math.min(2.5, Math.max(0.8, v * (e.deltaY < 0 ? 1.1 : 0.9))))}
        onPointerDown={(e) => { pan.current = { x: e.clientX - p.x, y: e.clientY - p.y }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (pan.current) setP({ x: e.clientX - pan.current.x, y: e.clientY - pan.current.y }); }}
        onPointerUp={() => { pan.current = null; }}
        style={{
          maxWidth: 'calc(100vw - 48px)', maxHeight: 'calc(100vh - 48px)', borderRadius: 16, objectFit: 'contain',
          transform: `translate(${p.x}px, ${p.y}px) scale(${s})`, cursor: 'grab', touchAction: 'none',
        }}
      />
    </div>,
    document.body,
  );
}
