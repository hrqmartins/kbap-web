import Header from '../components/Header';
import CategoryNav from '../components/CategoryNav';
import ProductCard from '../components/ProductCard';

import fotoGochujang from '../assets/Balde-Gochujang.png'; 
import fotoKaraage from '../assets/Balde-Karaage.png';

const mockProducts = {
  frangos: [
    { id: 1, name: 'K-Balde Gochujang', description: 'Pedaços de coxa e sobrecoxa, empanados no estilo coreano e besuntados no delicioso molho picante e doce.', imageUrl: fotoGochujang, sizes: [{ size: '300g', price: '33,90' }, { size: '500g', price: '55,90' }, { size: '700g', price: '75,90' }] },
    { id: 2, name: 'K-Balde Karaage', description: 'Pedaços de coxa e sobrecoxa, empanados no estilo coreano para a máxima crocância.', imageUrl: fotoKaraage, sizes: [{ size: '300g', price: '33,90' }, { size: '500g', price: '55,90' }, { size: '700g', price: '75,90' }] }
  ],
};

export default function Menu() {
  const whatsappLink = "https://wa.me/5511975796541?text=Ol%C3%A1%21+Gostaria+de+fazer+um+pedido%21";

  return (
    <div className="w-full flex flex-col relative">
      <Header />
      <CategoryNav />

      {/* Storytelling */}
      <section className="px-4 mb-16 text-center max-w-2xl mx-auto mt-4">
        <h2 className="text-xl md:text-2xl font-black text-brand-red uppercase mb-4 drop-shadow-sm">
          A Arte da Crocância Perfeita
        </h2>
        <p className="text-brand-dark/90 font-medium md:text-lg leading-relaxed bg-white/60 p-5 md:p-8 rounded-2xl shadow-sm backdrop-blur-sm border border-brand-red/10 ">
          O verdadeiro segredo do K-BAP reside no nosso <strong className="text-brand-navy">Karaage</strong>. 
          Cada pedaço de frango é meticulosamente marinado em especiarias asiáticas, empanado com nossa 
          técnica exclusiva de dupla fritura e servido estalando de tão crocante. Uma explosão 
          de umami e suculência que você nunca experimentou igual.
        </p>
      </section>

      <section id="frangos" className="pt-4 scroll-mt-24 px-4 mb-12 md:mb-16">
        <div className="flex items-center gap-4 mb-8 md:mb-12">
          <div className="flex-grow h-px bg-brand-red/30"></div>
          <h2 className="text-2xl md:text-3xl font-black text-brand-navy uppercase tracking-widest">Frangos</h2>
          <div className="flex-grow h-px bg-brand-red/30"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {mockProducts.frangos.map((produto) => (
            <ProductCard key={produto.id} {...produto} />
          ))}
        </div>
      </section>

      {/* Botão do Whatsapp para pedir */}
      <div className="flex justify-center px-4 mb-20 md:mb-24">
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full max-w-md bg-brand-red text-brand-cream text-center font-bold text-lg py-4 px-8 rounded-full shadow-lg hover:bg-brand-navy transition-all duration-300 border-2 border-brand-red hover:border-brand-navy transform hover:-translate-y-1"
        >
          FAÇA SEU PEDIDO!
        </a>
      </div>

    </div>
  );
}