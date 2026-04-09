export const metadata = {
  title: "Promo Terkini",
};

export default function PromoPage() {
  const promos = [
    {
      title: "Jumat Berkah",
      description: "Diskon 20% untuk semua menu burger setiap hari Jumat dari jam 13.00 - 15.00 WIB.",
      validUntil: "Desember 2026",
      code: "JUMATBERKAH"
    },
    {
      title: "Paket Berdua",
      description: "2 Brother Burger + 2 Minum. Hanya Rp 50.000 (Hemat 20rb!). Berlaku setiap hari.",
      validUntil: "Desember 2026",
      code: "BERDUA"
    }
  ];

  return (
    <div className="bg-cream min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-display text-charcoal mb-4">PROMO TERKINI</h1>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto font-medium">Banyak kejutan buat kalian yang sering nongkrong di Aldi'S Burger. Cek promo yang sedang aktif!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {promos.map((promo, idx) => (
            <div key={idx} className="bg-white p-8 rounded-md shadow-lg border-2 border-burger/20 hover:border-burger transition-colors group">
              <div className="inline-block bg-crust text-charcoal text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm mb-4">
                Promo Aktif
              </div>
              <h2 className="text-3xl font-display text-charcoal mb-3">{promo.title}</h2>
              <p className="text-charcoal/80 mb-6 min-h-[50px]">{promo.description}</p>
              
              <div className="flex justify-between items-end border-t border-charcoal/10 pt-4">
                <div>
                  <p className="text-xs text-charcoal/50 uppercase tracking-widest font-bold">Kode Promo</p>
                  <p className="text-lg font-bold text-burger">{promo.code}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-charcoal/50 uppercase tracking-widest font-bold">Berlaku s/d</p>
                  <p className="font-medium text-charcoal">{promo.validUntil}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
