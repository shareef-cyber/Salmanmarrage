import { Suspense } from 'react';
import Contact from './components/Container/Contact';
import HeroPage from './components/Container/HeroPage';
import ImageScrolls from './components/Container/ImageScrolls';
import Loading from './components/Container/Loading';
import Map from './components/Container/Map';

export default function Page() {
  return (
    <div className="min-h-screen bg-rose-50 overflow-x-hidden font-sans">
      {/* Suspense is used just in case you want to lazy-load images later */}
      <Suspense fallback={<Loading />}>
        <main className="pt-16"> {/* padding-top to avoid header overlap */}
          <HeroPage />
          <ImageScrolls />
          <Map />
          <Contact />
        </main>
      </Suspense>
    </div>
  );
}