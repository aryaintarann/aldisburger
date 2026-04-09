import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <div className="bg-cream min-h-screen py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-display text-charcoal mb-4">HUBUNGI KAMI</h1>
          <p className="text-lg text-charcoal/70 font-medium">Ada pertanyaan, kritik, atau mau booking? Kami siap membantu.</p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-md shadow-xl border border-charcoal/5">
          <div className="mb-10 text-center p-8 bg-charcoal text-cream rounded-md">
            <h2 className="text-3xl font-display text-burger mb-2">Punya Saran Atau Kolaborasi?</h2>
            <p className="opacity-80 mb-6">Kami dengan senang hati menerima masukan Anda. Hubungi kami langsung melalui Sosial Media kami.</p>
            <Button href="https://instagram.com/aldis.burger" variant="primary" size="lg">
              Kirim Pesan (Instagram)
            </Button>
          </div>

          <div className="text-center font-medium mt-10 text-charcoal/70">
            <p>Atau datang langsung ke alamat kami di:</p>
            <p className="font-bold text-charcoal mt-2">Jl. Cempaka Putih Timur 12 No.8A, Jakarta Pusat</p>
          </div>
        </div>
      </div>
    </div>
  );
}
