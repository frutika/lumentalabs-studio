import { readFile } from 'node:fs/promises';
import path from 'node:path';
import OgDiagram from './OgDiagram';

// Art for the lower panel of a post's OG card: the post's photo when it has one
// (read from public/ at build time, inlined as a data URI for Satori), else the
// diagram the on-page cover uses.
export async function ogCoverArt(post) {
  const src = post?.image?.src;
  if (src && /^\/media\/blog\/[a-z0-9-]+\.jpg$/.test(src)) {
    try {
      const buf = await readFile(path.join(process.cwd(), 'public', src));
      return (
        <img
          src={`data:image/jpeg;base64,${buf.toString('base64')}`}
          width={1072}
          height={402}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      );
    } catch {
      // fall through to the diagram
    }
  }
  return <OgDiagram variant={post?.cover} />;
}
