export type MenuTag = 'best-seller' | 'new' | 'featured' | 'signature' | 'jumbo' | 'reguler';

export interface AddOn {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;         // dalam IDR (Rupiah)
  pattyWeight: number;   // dalam gram
  servings: string;      // contoh: "1 orang", "2-4 orang"
  category: 'burger' | 'sides' | 'drinks' | 'combo';
  tags: MenuTag[];
  availableAddOns: string[];
  image: string;         // public path equivalent or high-res layout from unsplash
  isAvailable: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: 'menu-001',
    slug: 'brother-burger',
    name: 'Brother Burger',
    description: 'Burger simpel untuk yang mau coba. Patty sapi 60g, roti bun lembut dipanggang, sayuran segar, dan saus spesial.',
    price: 24000,
    pattyWeight: 60,
    servings: '1 orang',
    category: 'burger',
    tags: ['reguler'],
    availableAddOns: ['addon-cheese', 'addon-mozza', 'addon-patty-brother'],
    // Placeholder image reflecting real world high quality burgers
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&h=600&fit=crop',
    isAvailable: true,
  },
  {
    id: 'menu-002',
    slug: 'big-brother-burger',
    name: 'Big Brother Burger',
    description: 'Favorit pelanggan! Patty lebih tebal 100g, porsi lebih kenyang. Roti dipanggang, patty di-grill dengan saus BBQ.',
    price: 29000,
    pattyWeight: 100,
    servings: '1 orang',
    category: 'burger',
    tags: ['best-seller', 'featured'],
    availableAddOns: ['addon-cheese', 'addon-mozza', 'addon-patty-big-brother'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&h=600&fit=crop',
    isAvailable: true,
  },
  {
    id: 'menu-003',
    slug: 'gallagher-burger',
    name: 'Gallagher Burger',
    description: '"Burger Terbesar di Bumi!" Monster burger 250g terinspirasi Liam Gallagher. Cocok untuk 2-4 orang.',
    price: 65000,
    pattyWeight: 250,
    servings: '2-4 orang',
    category: 'burger',
    tags: ['jumbo', 'featured', 'signature'],
    availableAddOns: [],
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=800&h=600&fit=crop',
    isAvailable: true,
  },
];

export const addOns: AddOn[] = [
  { id: 'addon-patty-brother',     name: 'Extra Patty Brother',     price: 10000 },
  { id: 'addon-patty-big-brother', name: 'Extra Patty Big Brother', price: 16000 },
  { id: 'addon-cheese',            name: 'Cheese (Keju Slice)',      price: 5000  },
  { id: 'addon-mozza',             name: 'Mozza (Mozzarella)',       price: 8000  },
];
