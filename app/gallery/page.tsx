import Image from "next/image";

export const metadata = {
  title: "Galeri",
};

export default function GalleryPage() {
  const images = [
    "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&fit=crop",
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&fit=crop",
    "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=800&fit=crop",
    "https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=800&fit=crop",
  ];

  return (
    <div className="bg-cream min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-display text-charcoal mb-4">GALERI</h1>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto font-medium">Suasana Open Kitchen dan kelezatan di Aldi'S Burger.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, idx) => (
            <div key={idx} className="shadow-lg rounded-md overflow-hidden relative group aspect-square">
              <Image 
                src={src} 
                alt="Galeri Aldi'S Burger"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <span className="text-white font-bold tracking-widest text-sm uppercase">Lihat</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
