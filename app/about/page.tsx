import Image from "next/image";

export const metadata = {
  title: "Tentang Kami",
};

export default function AboutPage() {
  return (
    <div className="bg-cream min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-display text-charcoal mb-10 text-center">TENTANG ALDI'S BURGER</h1>
        
        <div className="relative w-full h-64 md:h-96 rounded-md overflow-hidden mb-12 shadow-lg">
          <Image 
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&h=800&fit=crop"
            alt="Aldi's Burger Team"
            fill
            className="object-cover"
          />
        </div>

        <div className="prose prose-lg pr-4 text-charcoal marker:text-burger">
          <p className="text-xl font-medium leading-relaxed mb-6">
            Aldi'S Burger lahir dari obsesi sederhana kami untuk menyajikan <strong>burger lokal</strong> dengan kualitas bumbu rahasia dan harga yang masuk akal bagi masyarakat luas.
          </p>
          <p className="mb-6">
            Di Cempaka Putih, Jakarta Pusat, kami meracik setiap porsi dengan penuh dedikasi. Kami menerapkan konsep <em>Open Kitchen</em>—setiap pelanggan yang datang bisa melihat pesanan mereka dipanggang di atas grill secara transparan karena kami bangga dengan kualitas patty sapi 100% dan bahan-bahan yang kami gunakan!
          </p>

          <blockquote className="border-l-4 border-burger pl-6 italic mb-10 text-xl font-semibold opacity-80 mt-10">
            "Aldi's Burger Cempaka Putih rotinya lembut dagingnya Juicy Lucy Mahalini Rizky Febian bisa pesan online!"
          </blockquote>

          <h2 className="text-3xl font-display text-charcoal mb-4">Falsafah Kami</h2>
          <ul className="list-disc mb-10 space-y-2">
            <li><strong>Bahan Fresh:</strong> Semua bahan sayur dan roti tiba dalam kondisi baru setiap hari.</li>
            <li><strong>100% Beef:</strong> Kami tidak pernah mencampur bahan pengisi buatan. Patty kami murni dari potongan daging sapi utuh.</li>
            <li><strong>Harga Jujur:</strong> Kualitas mall tanpa perlu merogoh kantong dalam.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
