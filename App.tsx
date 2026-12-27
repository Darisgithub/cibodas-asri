import { useCallback, useState } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Highlights } from "./components/Highlights";
import { LocationMap } from "./components/LocationMap";
import { Navbar } from "./components/Navbar";
import { PhotoGallery } from "./components/PhotoGallery";
import { VideoGallery } from "./components/VideoGallery";
import { NAV_ITEMS, type GalleryFilter } from "./data/site";
import { useScrollReveal, useScrollSpy } from "./hooks";
import { scrollToId } from "./lib/scroll";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const activeId = useScrollSpy(SECTION_IDS);
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("Semua");
  useScrollReveal();

  /* Kartu "Empat Pengalaman Unggulan" → buka galeri dengan filter kategorinya. */
  const showCategory = useCallback((filter: GalleryFilter) => {
    setGalleryFilter(filter);
    scrollToId("galeri");
  }, []);

  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <Navbar activeId={activeId} />

      <main id="konten">
        <Hero />
        <Highlights onSelect={showCategory} />
        <About />
        <PhotoGallery filter={galleryFilter} onFilterChange={setGalleryFilter} />
        <VideoGallery />
        <LocationMap />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
