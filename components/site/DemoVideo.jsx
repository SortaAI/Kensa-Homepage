// A demo video from lib/videos.js. While the recording is missing it renders a "Video pendiente"
// box, except on the live site, where it renders nothing (NEXT_PUBLIC_PENDING_VIDEOS is set in
// next.config.mjs).
import { VIDEOS } from '@/lib/videos';

export const showsVideo = (id) => Boolean(VIDEOS[id]) && (VIDEOS[id].ready || process.env.NEXT_PUBLIC_PENDING_VIDEOS === '1');

const CSS = `
.kn-video{margin:0 auto;width:100%;max-width:960px}
.kn-video video,.kn-video__pending{display:block;width:100%;aspect-ratio:16/9;border-radius:20px;box-sizing:border-box}
.kn-video video{height:auto;background:#0E2A3B;border:1px solid #E4D9D2;box-shadow:0 30px 70px -20px rgba(14,42,59,.22)}
.kn-video__pending{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:20px;text-align:center;border:1.5px dashed #B9A79D;background:rgba(255,255,255,.6);color:#33495A;font-size:14px;line-height:1.5}
.kn-video__pending b{font-size:12px;font-weight:600;color:#7A4D00}
.kn-video__pending strong{font-size:clamp(16px,2.2vw,22px);line-height:1.3;font-weight:600;color:#0E2A3B;text-wrap:balance}
.kn-video figcaption{margin-top:14px;text-align:center;font-size:14px;line-height:1.6;color:#4B5D69}
`;

export default function DemoVideo({ id, caption = true, style }) {
  if (!showsVideo(id)) return null;
  const v = VIDEOS[id];
  return (
    <figure className="kn-video" style={style} data-video={id}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {v.ready ? (
        <video controls playsInline preload="none" poster={`/video/${id}.jpg`} width="1920" height="1080" aria-label={v.title}>
          <source src={`/video/${id}.mp4`} type="video/mp4" />
        </video>
      ) : (
        <div className="kn-video__pending">
          <b>Video pendiente · {v.n} de {Object.keys(VIDEOS).length}</b>
          <strong>{v.title}</strong>
          <span>{v.length} · public/video/{id}.mp4</span>
        </div>
      )}
      {caption ? <figcaption>{v.line}</figcaption> : null}
    </figure>
  );
}
