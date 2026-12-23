// Marks where a product image will go during the site overhaul. It names the frame to take
// from the "Kensa master UI board" design canvas and the shots.so mockup to put it in, so the
// image can be produced outside the code and dropped in later. Replace each slot with an <img>
// once its image exists (search the code for "ShotSlot").
export const SHOT_SLOT_CSS = `
.kn-slot{margin:0;width:100%;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:clamp(20px,3vw,32px);border:1.5px dashed #B9A79D;border-radius:20px;background:rgba(255,255,255,.5);color:#33495A;font-size:14px;line-height:1.55;text-align:left}
.kn-slot b{display:block;font-size:12px;font-weight:600;letter-spacing:.02em;color:#7A4D00}
.kn-slot dl{margin:0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px}
.kn-slot dt{color:#4B5D69}
.kn-slot dd{margin:0;text-wrap:pretty;font-weight:500;color:#0E2A3B;overflow-wrap:anywhere}
`;

export default function ShotSlot({ frame, mockup, note, ratio = '4 / 3', maxWidth = '100%' }) {
  return (
    <figure className="kn-slot" style={{ aspectRatio: ratio, maxWidth }} data-shot-frame={frame} data-shot-mockup={mockup}>
      <b>Imagen pendiente</b>
      <dl>
        <dt>Tablero</dt>
        <dd>{frame}</dd>
        <dt>shots.so</dt>
        <dd>{mockup}</dd>
        {note ? (
          <>
            <dt>Nota</dt>
            <dd>{note}</dd>
          </>
        ) : null}
      </dl>
    </figure>
  );
}
