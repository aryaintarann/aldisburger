import { menuItems } from "@/data/menu";
import { MenuCard } from "@/components/ui/MenuCard";

export const metadata = {
  title: "Menu Burger",
  description: "Lihat daftar menu lengkap Aldi'S Burger. Mulai dari Brother Burger hingga Gallagher Burger jumbo.",
};

export default function MenuPage() {
  return (
    <div className="bg-cream min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl md:text-7xl font-display text-charcoal mb-4">MENU KAMI</h1>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto font-medium">Bikin ngiler, ramah di kantong. Semua burger pakai daging sapi asli yang di-grill fresh!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {menuItems.map((item, idx) => (
            <div key={item.id} className="animate-in fade-in slide-in-from-bottom-8 duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
              <MenuCard item={item} priority={idx < 3} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
