import { useState } from 'react';
import { ShopProvider } from './context/ShopContext';
import { useMotion } from './hooks/useMotion';
import { Preloader } from './components/Preloader';
import { Cursor } from './components/Cursor';
import { Header } from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { CollectionsRail } from './components/CollectionsRail';
import { Marquee } from './components/Marquee';
import { Shop } from './components/Shop';
import { Spotlight } from './components/Spotlight';
import { Chapters } from './components/Chapters';
import { BestSellers } from './components/BestSellers';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { ProductModal } from './components/ProductModal';
import { Toast } from './components/Toast';
import { InfoDialog, type InfoTopic } from './components/InfoDialog';

export default function App() {
  const [info, setInfo] = useState<InfoTopic | null>(null);
  useMotion();
  return (
    <ShopProvider>
      <Preloader />
      <a className="skip-link" href="#boutique">
        Aller à la boutique
      </a>
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <CollectionsRail />
        <Marquee />
        <Shop />
        <Spotlight />
        <Chapters />
        <BestSellers />
        <Newsletter />
      </main>
      <Footer onInfo={setInfo} />
      <MobileMenu />
      <SearchOverlay />
      <CartDrawer />
      <ProductModal />
      <Toast />
      <InfoDialog topic={info} onClose={() => setInfo(null)} />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </ShopProvider>
  );
}
