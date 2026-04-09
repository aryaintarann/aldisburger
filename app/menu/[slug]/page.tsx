import Image from "next/image";
import { notFound } from "next/navigation";
import { menuItems, addOns } from "@/data/menu";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import { Metadata } from "next";

export function generateStaticParams() {
  return menuItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = menuItems.find(i => i.slug === slug);
  if (!item) return { title: "Menu tidak ditemukan" };
  
  return {
    title: item.name,
    description: item.description,
  };
}

export default async function MenuDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = menuItems.find(i => i.slug === slug);
  
  if (!item) {
    notFound();
  }

  const relatedAddons = addOns.filter(a => item.availableAddOns.includes(a.id));

  return (
    <article className="bg-cream min-h-screen">
      <div className="w-full h-[50vh] md:h-[60vh] relative bg-charcoal">
        <Image 
          src={item.image} 
          alt={item.name} 
          fill 
          priority
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/10 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-32 relative z-10 mb-24">
        <div className="bg-white rounded-md shadow-xl border border-charcoal/5 p-8 md:p-12 animate-in slide-in-from-bottom-8 fade-in duration-500">
          <div className="flex flex-wrap gap-2 mb-4">
            {item.tags.includes('best-seller') && <Badge variant="crust">Best Seller</Badge>}
            {item.tags.includes('jumbo') && <Badge variant="burger">Jumbo/Monster</Badge>}
            {item.tags.includes('signature') && <Badge variant="default">Signature</Badge>}
          </div>

          <h1 className="text-5xl md:text-7xl font-display text-charcoal mb-2 leading-none">{item.name}</h1>
          <p className="text-3xl font-bold text-burger mb-8">{formatCurrency(item.price)}</p>

          <p className="text-lg md:text-xl text-charcoal/80 mb-8 leading-relaxed">
            {item.description}
          </p>

          <div className="grid grid-cols-2 gap-6 mb-12 border-y border-charcoal/10 py-6">
            <div>
              <h3 className="font-bold text-charcoal/50 uppercase text-xs tracking-wider mb-1">Berat Patty</h3>
              <p className="text-xl font-medium text-charcoal">{item.pattyWeight}g</p>
            </div>
            <div>
              <h3 className="font-bold text-charcoal/50 uppercase text-xs tracking-wider mb-1">Porsi</h3>
              <p className="text-xl font-medium text-charcoal">{item.servings}</p>
            </div>
          </div>

          {relatedAddons.length > 0 && (
            <div className="mb-12">
              <h3 className="text-2xl font-display mb-4 text-charcoal">Tambahan / Add-Ons</h3>
              <ul className="space-y-3">
                {relatedAddons.map(addon => (
                  <li key={addon.id} className="flex justify-between border-b border-charcoal/5 pb-2">
                    <span className="text-charcoal/80 font-medium">{addon.name}</span>
                    <span className="font-bold text-charcoal">+{formatCurrency(addon.price)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Button 
            href="https://gofood.co.id/jakarta/restaurant/aldi-s-burger-cempaka-putih-884b4289-aaa2-486f-9acb-d8ea534fc6a6" 
            size="lg" 
            className="w-full sm:w-auto shadow-lg shadow-burger/20"
          >
            Pesan via GoFood Sekarang 🚚
          </Button>
        </div>
      </div>
    </article>
  );
}
