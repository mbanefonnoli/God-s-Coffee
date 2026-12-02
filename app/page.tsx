import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { site } from '@/content/site';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Highlights from '@/components/Highlights';
import Products from '@/components/Products';
import MobileContactBar from '@/components/MobileContactBar';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';

export interface Asset {
  /** Public path with a content hash appended, or the bare path if missing. */
  src: string;
  exists: boolean;
}

/**
 * Resolved once at build time. The hash is what makes replacing an image at the
 * same filename actually reach people: `_headers` caches /images/* for a long
 * time, so without it browsers and the CDN keep serving the previous picture.
 */
function asset(publicPath: string): Asset {
  try {
    const file = path.join(process.cwd(), 'public', publicPath);
    const bytes = fs.readFileSync(file);
    const hash = crypto.createHash('sha1').update(bytes).digest('hex').slice(0, 8);
    return { src: `${publicPath}?v=${hash}`, exists: true };
  } catch {
    return { src: publicPath, exists: false };
  }
}

export default function Home() {
  const hero = asset(site.images.hero);
  const gallery = site.images.gallery.map(asset);
  const logo = asset('/images/logo-cream.webp');

  return (
    <>
      <span id="top" />
      <Header logo={logo} />
      <main id="main">
        <Hero hero={hero} logo={logo} />
        <Menu />
        <Products />
        <About image={gallery[0]} />
        <Highlights />
        <Gallery images={gallery} />
        <Visit />
      </main>
      <Footer year={new Date().getFullYear()} />
      <MobileContactBar />
    </>
  );
}
