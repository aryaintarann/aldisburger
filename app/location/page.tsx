import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Lokasi Toko",
  description: "Kunjungi toko Aldi'S Burger di Cempaka Putih. Jam buka setiap hari 09:00 - 22:00.",
};

export default function LocationPage() {
  return (
    <div className="bg-cream min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 px-4">
          <h1 className="text-5xl md:text-7xl font-display text-charcoal mb-4">LOKASI KAMI</h1>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto font-medium">Datang langsung ke kedai kami. Lihat langsung panggangan patty yang Juicy Lucy!</p>
        </div>

        <div className="bg-white rounded-md shadow-xl border border-charcoal/5 overflow-hidden flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 min-h-[400px] relative bg-charcoal">
            {/* Embedded Google map component */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3966.62095066922!2d106.86877!3d-6.18146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5ccacbdf5af%3A0xe6bf44b4e54de70f!2sJl.%20Cempaka%20Putih%20Timur%2012%20No.8A!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Aldi'S Burger"
            />
          </div>
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-charcoal text-cream">
            <h2 className="font-display text-4xl text-burger mb-6">ALDI'S BURGER CEMPAKA PUTIH</h2>
            
            <div className="mb-8 space-y-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal/50 bg-crust inline-block px-2 py-0.5 rounded-sm mb-3">Alamat</h3>
                <p className="text-lg text-cream/90 leading-relaxed">
                  Jl. Cempaka Putih Timur 12 No.8A,<br />
                  Cempaka Putih, Jakarta Pusat
                </p>
                <p className="text-sm text-burger mt-3 font-medium flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-burger opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-burger"></span>
                  </span>
                  Patokan: Belakang Pizza Hut Cempaka Putih
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal/50 bg-crust inline-block px-2 py-0.5 rounded-sm mb-3">Jam Buka</h3>
                <p className="text-lg text-cream/90">
                  Setiap Hari<br />
                  <span className="font-bold">09.00 – 22.00 WIB</span>
                </p>
              </div>
            </div>

            <Button href="https://maps.google.com/?q=Jl.+Cempaka+Putih+Timur+12+No.8A,+Jakarta+Pusat" variant="outline" className="w-full md:w-auto border-cream text-cream hover:bg-cream hover:text-charcoal mt-6">
              Buka di Google Maps
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
