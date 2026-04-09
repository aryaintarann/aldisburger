import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link href="/" className="inline-block mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burger rounded-sm">
            <h2 className="font-display text-4xl text-burger">ALDI'S BURGER</h2>
          </Link>
          <p className="text-cream/70 max-w-sm mb-6 leading-relaxed">
            Lahir dari obsesi sederhana: burger lokal jujur, enak, dan terjangkau.
            Rotinya lembut, dagingnya Juicy Lucy!
          </p>
        </div>
        
        <div>
          <h3 className="font-bold uppercase tracking-wider mb-6 text-burger text-sm">Halaman Utama</h3>
          <ul className="space-y-4">
            <li><Link href="/menu" className="text-cream/80 hover:text-white transition-colors py-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burger rounded-sm">Menu Kami</Link></li>
            <li><Link href="/promo" className="text-cream/80 hover:text-white transition-colors py-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burger rounded-sm">Promo Terkini</Link></li>
            <li><Link href="/about" className="text-cream/80 hover:text-white transition-colors py-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burger rounded-sm">Tentang Kami</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold uppercase tracking-wider mb-6 text-burger text-sm">Informasi</h3>
          <ul className="space-y-4">
            <li><Link href="/location" className="text-cream/80 hover:text-white transition-colors py-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burger rounded-sm">Lokasi & Jam Buka</Link></li>
            <li><Link href="/contact" className="text-cream/80 hover:text-white transition-colors py-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burger rounded-sm">Hubungi Kami</Link></li>
            <li>
              <a href="https://instagram.com/aldis.burger" target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-white transition-colors py-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burger rounded-sm">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center text-sm opacity-50 gap-4">
        <span>&copy; {new Date().getFullYear()} Aldi'S Burger. Hak cipta dilindungi.</span>
        <span>Burgernya Indonesia! 🍔</span>
      </div>
    </footer>
  );
}
