export default function CategoryNav() {
  const categories = [
    { id: 'frangos', label: 'Frangos' },
    { id: 'molhos', label: 'Molhos' },
    { id: 'bebidas', label: 'Bebidas' },
  ];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Compensa a altura de um possível Header fixo no mobile
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/90 backdrop-blur-md py-3 mb-6 shadow-sm rounded-b-xl flex justify-center gap-3 overflow-x-auto px-4">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => handleScroll(cat.id)}
          className="px-5 py-2 border-2 border-brand-red text-brand-red font-bold rounded-full hover:bg-brand-red hover:text-brand-cream transition-colors whitespace-nowrap"
        >
          [{cat.label}]
        </button>
      ))}
    </nav>
  );
}