// A work's picture as its card draws it (InspirationPage.tsx ReferenceCover): its address and stored size; '' when it has none. A plain
// function, so the collections index can choose its covers at build time (scripts/inspiration-split.mjs) as the page would.
import { isPlatformVideo } from './platform-video';
import { isPortfolioPost } from './portfolio-post';
import { isYouTube } from './youtube-video';
export type Picture = { src: string; width?: number; height?: number };
type Sized = { width?: number; height?: number };
type Permitted = { kind: string; url: string; poster?: string } & Sized;
export function pictureFor(record: { id: string; source: string }, media?: { poster: string } & Sized, preview?: { image: string } & Sized): Picture {
  const { video, portfolio, media: own } = record as { video?: unknown; portfolio?: unknown; media?: Permitted };
  if (record.source === 'permission') return own?.kind === 'video' ? { src: own.poster ?? '', width: own.width, height: own.height } : { src: record.id };
  if (media) return { src: media.poster, width: media.width, height: media.height };
  if (isYouTube(video)) return { src: video.id, width: 320, height: 180 };
  const platform = isPlatformVideo(video), post = platform ? video.poster : isPortfolioPost(portfolio) ? portfolio.cover : undefined;
  if (post) return { src: post.url, width: post.width, height: post.height };
  return preview && !platform ? { src: preview.image, width: preview.width, height: preview.height } : { src: '' };
}
