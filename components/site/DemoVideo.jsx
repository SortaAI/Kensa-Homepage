// A demo video from lib/videos.js. While the recording is missing it renders a "Video pendiente"
// box, except on the live site, where it renders nothing (NEXT_PUBLIC_PENDING_VIDEOS is set in
// next.config.mjs).
import { VIDEOS } from '@/lib/videos';
import LoopVideo from './LoopVideo';

export const showsVideo = (id) => Boolean(VIDEOS[id]) && (VIDEOS[id].ready || process.env.NEXT_PUBLIC_PENDING_VIDEOS === '1');

// The border leaves the video a box that isn't exactly 16:9, so without object-fit:cover the
// background shows as a thin bar on each side.
const CSS = `
.kn-video{margin:0 auto;width:100%;max-width:960px}
.kn-video video,.kn-video__pending{display:block;width:100%;aspect-ratio:16/9;border-radius:20px;box-sizing:border-box}
.kn-video video{height:auto;object-fit:cover;background:#F1EBE1;border:1px solid #E4D9D2;box-shadow:0 30px 70px -20px rgba(14,42,59,.22)}
.kn-video__loop{position:relative}
.kn-video__loop button{position:absolute;right:12px;bottom:12px;display:flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:rgba(14,42,59,.72);color:#fff;cursor:pointer}
.kn-video__loop button:hover{background:#0E2A3B}
.kn-video__loop button:focus-visible{outline:3px solid #fff;outline-offset:-5px}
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
        <LoopVideo src={`/video/${id}.mp4`} poster={`/video/${id}.jpg`} label={v.title} />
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
