export default function Marquee() {
  const words = ['Trasformazione', 'Eleganza', 'Identità', 'Bellezza', 'Esclusività', 'Confidenza', 'Essenza'];

  return (
    <div className="relative py-8 bg-noir overflow-hidden border-y border-creme/[0.03]">
      <div className="flex animate-[marquee_40s_linear_infinite] whitespace-nowrap">
        {[...words, ...words, ...words].map((word, i) => (
          <span key={i} className="flex items-center">
            <span className="font-serif text-lg md:text-xl italic text-creme/[0.07] tracking-[0.1em] mx-8">
              {word}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-oro/10 mx-4" />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
