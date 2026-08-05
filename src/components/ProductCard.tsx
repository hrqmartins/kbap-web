interface ProductCardProps {
  name: string;
  description: string;
  imageUrl: string;
  sizes: { size: string; price: string }[];
}

export default function ProductCard({ name, description, imageUrl, sizes }: ProductCardProps) {
  return (
    <article className="bg-white/80 backdrop-blur-md border border-brand-red/20 shadow-md rounded-2xl overflow-hidden flex flex-col h-full">
      {/* Imagem */}
      <div className="h-48 sm:h-56 w-full bg-brand-cream flex items-center justify-center overflow-hidden shrink-0 p-4">
        <img 
          src={imageUrl} 
          alt={`Foto de ${name}`} 
          className="object-contain w-full h-full transform hover:scale-105 transition-transform duration-300 drop-shadow-md"
        />
      </div>

      {/* Conteúdo */}
      <div className="p-4 flex flex-col flex-grow justify-between text-center gap-4">
        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-brand-navy uppercase italic leading-tight">{name}</h3>
          <p className="text-xs sm:text-sm text-brand-dark mt-2 leading-relaxed">{description}</p>
        </div>

        {/* Preços */}
        <div className="bg-brand-cream rounded-lg p-2 text-sm font-semibold flex flex-col gap-1 w-full">
          {sizes.map((item, index) => (
            <div key={index} className="flex justify-between items-center border-b border-brand-red/10 pb-1 last:border-0 last:pb-0 px-2 text-brand-dark">
              <span>{item.size}</span>
              <span>R$ {item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}