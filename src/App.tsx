import { useState } from 'react';
import { ShopProvider } from './context/ShopContext';
import { Header } from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import { Hero } from './components/Hero';
import { Collections } from './components/Collections';
import { Shop } from './components/Shop';
import { Editorial } from './components/Editorial';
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
  return (
    <ShopProvider>
      <a className="skip-link" href="#collections">
        Aller au contenu
      </a>
      <Header />
      <main>
        <Hero />
        <Collections />
        <Shop />
        <Editorial />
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
    </ShopProvider>
  );
}
