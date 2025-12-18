import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, MessageCircle, Instagram, MapPin } from "lucide-react";

const Booking = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/252637377219", "_blank");
  };

  const handleInstagram = () => {
    window.open("https://instagram.com/zeynu-moh", "_blank");
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link to="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Dalbo <span className="gradient-text">Kursi</span>
              </h1>
              <p className="text-muted-foreground mt-2">Nala soo xiriir si aad kursi u dalbato</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-xl font-display font-bold text-foreground mb-6">
                  Nala Soo Xiriir
                </h3>
                
                <div className="space-y-4">
                  {/* Phone */}
                  <a 
                    href="tel:+252637377219"
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Telefoon</p>
                      <p className="text-foreground font-medium">+252-63-7377219</p>
                    </div>
                  </a>

                  {/* WhatsApp */}
                  <button 
                    onClick={handleWhatsApp}
                    className="w-full flex items-center gap-4 p-4 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-muted-foreground">WhatsApp</p>
                      <p className="text-foreground font-medium">Nala Soo Hadal</p>
                    </div>
                  </button>

                  {/* Instagram */}
                  <button 
                    onClick={handleInstagram}
                    className="w-full flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-[#833AB4]/10 via-[#FD1D1D]/10 to-[#F77737]/10 hover:from-[#833AB4]/20 hover:via-[#FD1D1D]/20 hover:to-[#F77737]/20 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center">
                      <Instagram className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-muted-foreground">Instagram</p>
                      <p className="text-foreground font-medium">@zeynu-moh</p>
                    </div>
                  </button>

                  {/* Location */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Goobta</p>
                      <p className="text-foreground font-medium">Muqdisho, Soomaaliya</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-xl font-display font-bold text-foreground mb-4">
                  Saacadaha Shaqada
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sabti - Khamiis</span>
                    <span className="text-foreground font-medium">8:00 AM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Jimce</span>
                    <span className="text-foreground font-medium">2:00 PM - 11:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2">
              <BookingForm />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default Booking;
