import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { menuItems } from "@/data/menu";
import { MenuCard } from "@/components/ui/MenuCard";

export default function Home() {
  const featuredMeals = menuItems.filter(item => item.tags.includes("best-seller") || item.tags.includes("featured")).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] md:min-h-screen w-full flex items-center justify-center overflow-hidden bg-charcoal">
        <Image
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2000&h=1200&fit=crop"
          alt="Aldi's Burger Signature Fresh Burger"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-4 text-center mt-20">
          <h1 className="text-7xl md:text-9xl font-display text-cream mb-6 drop-shadow-lg tracking-wider animate-in slide-in-from-bottom-8 fade-in flex flex-col duration-700">
            <span className="text-burger block mb-2">BURGER LOKAL.</span>
            <span>RASA BINTANG LIMA.</span>
          </h1>
          <p className="text-lg md:text-2xl font-medium text-cream/90 max-w-2xl mx-auto mb-10 drop-shadow-md animate-in slide-in-from-bottom-8 fade-in duration-700 delay-150">
            Rotinya lembut, dagingnya Juicy Lucy! Mahalinik Rizky Febian juga bisa pesan online!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in slide-in-from-bottom-8 fade-in duration-700 delay-300">
            <Button href="/menu" size="lg" className="w-full sm:w-auto shadow-xl shadow-burger/20 group">
              Lihat Menu
            </Button>
            <Button href="/location" variant="outline" size="lg" className="w-full sm:w-auto border-cream text-cream hover:bg-cream hover:text-charcoal shadow-xl">
              Temukan Kami
            </Button>
          </div>
        </div>
      </section>

      {/* FEATURED SET SECTION */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-display mb-4 text-charcoal">FAVORIT PELANGGAN</h2>
            <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">Menu andalan yang bikin nagih! Porsi jujur, rasa mantap, dibuat langsung pakai bahan fresh setiap hari.</p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {featuredMeals.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button href="/menu" variant="secondary" size="lg" className="shadow-sm">Lihat Semua Menu &rarr;</Button>
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="py-0 flex flex-col lg:flex-row min-h-[60vh] bg-charcoal">
        <div className="w-full lg:w-1/2 relative min-h-[40vh] lg:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=1200&h=1200&fit=crop"
            alt="Memasak Burger Aldi"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="w-full lg:w-1/2 flex items-center p-8 md:p-16 lg:p-24 lg:-ml-10 z-10 bg-gradient-to-r from-charcoal via-charcoal to-transparent">
          <div className="max-w-xl text-cream">
            <h2 className="text-4xl md:text-5xl font-display mb-6 leading-tight">JUJUR DI HARGA,<br />MAXIMAL DI RASA.</h2>
            <p className="text-lg text-cream/80 mb-6 leading-relaxed">
              Aldi'S Burger lahir dari obsesi sederhana: gampang banget bikin burger lokal yang rasanya nggak kalah sama brand impor asal mau jujur sama bahan. Daging sapi murni, bun empuk berkualitas, digrill di "Open Kitchen" biar kalian lihat sendiri transparansinya.
            </p>
            <Button href="/about" variant="primary" size="md">Kenali Lebih Jauh</Button>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-display mb-12">"RASA BINTANG LIMA, HARGA KAKI LIMA"</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-md shadow-sm border border-charcoal/5">
              <div className="text-4xl font-display text-burger mb-2">4.8/5</div>
              <div className="text-crust flex justify-center mb-4 text-2xl">★★★★★</div>
              <p className="font-bold text-charcoal">Rating Google Review</p>
              <p className="text-sm text-charcoal/60 mt-2">Dari ribuan pelanggan setia</p>
            </div>
            <div className="p-8 bg-white rounded-md shadow-sm border border-charcoal/5 group">
              <div className="text-4xl font-display text-burger mb-2 group-hover:scale-110 transition-transform">100%</div>
              <div className="text-crust flex justify-center mb-4 text-2xl">🍔</div>
              <p className="font-bold text-charcoal">Fresh Beef Patty</p>
              <p className="text-sm text-charcoal/60 mt-2">Dibuat setiap hari</p>
            </div>
            <div className="p-8 bg-white rounded-md shadow-sm border border-charcoal/5">
              <div className="text-4xl font-display text-burger mb-2">Viral</div>
              <div className="text-crust flex justify-center mb-4 text-2xl">🔥</div>
              <p className="font-bold text-charcoal">Di Sosmed</p>
              <p className="text-sm text-charcoal/60 mt-2">Sering diserbu buat konten</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
