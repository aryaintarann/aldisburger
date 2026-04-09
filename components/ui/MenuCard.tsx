import Image from 'next/image';
import { MenuItem } from '@/data/menu';
import { Badge } from './Badge';
import { Button } from './Button';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function MenuCard({ item, priority = false }: { item: MenuItem; priority?: boolean }) {
  return (
    <div className="group relative flex flex-col bg-white rounded-md shadow-sm border border-charcoal/5 overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
        <Image 
          src={item.image} 
          alt={item.name} 
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {item.tags.includes('best-seller') && <Badge variant="crust">Best Seller</Badge>}
          {item.tags.includes('jumbo') && <Badge variant="burger">Jumbo/Monster</Badge>}
        </div>
      </div>
      
      <div className="flex flex-col flex-grow p-4 md:p-5">
        <div className="flex justify-between items-start mb-2 gap-4">
          <h3 className="text-2xl font-display leading-none">{item.name}</h3>
          <span className="font-bold text-burger flex-shrink-0 whitespace-nowrap">{formatCurrency(item.price)}</span>
        </div>
        
        <p className="text-patty text-sm flex-grow mb-4 opacity-80 leading-relaxed">{item.description}</p>
        
        <div className="flex items-center justify-between mt-auto z-10">
          <div className="text-xs text-charcoal/60 font-semibold space-x-2">
            <span>{item.pattyWeight}g Patty</span>
            <span>&bull;</span>
            <span>{item.servings}</span>
          </div>
          <Button href={`/menu/${item.slug}`} size="sm" variant="outline" className="gap-1 bg-white border-charcoal/20">
            Detail <ChevronRight size={16} />
          </Button>
        </div>
      </div>
      <Link href={`/menu/${item.slug}`} className="absolute inset-0 z-0" aria-label={`Lihat detail ${item.name}`} />
    </div>
  );
}
