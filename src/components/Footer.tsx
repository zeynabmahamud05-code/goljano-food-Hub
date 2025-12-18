import { Link } from "react-router-dom";
import { Phone, Instagram, MapPin, Clock, MessageCircle } from "lucide-react";

const Footer = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/252637377219", "_blank");
  };

  const handleInstagram = () => {
    window.open("https://instagram.com/zeynu-moh", "_blank");
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-display font-bold gradient-text mb-4">
              Goljano
            </h3>
            <p className="text-muted-foreground mb-6">
              Meesha ugu fiican ee cuntada Muqdisho. Ku soo dhawoow si aad u dhadhamisid cunto macaan.
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleWhatsApp}
                className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition-transform"
              >
                <MessageCircle className="w-5 h-5 text-primary-foreground" />
              </button>
              <button
                onClick={handleInstagram}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Instagram className="w-5 h-5 text-primary-foreground" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-bold text-foreground mb-6">
              Links Degdeg Ah
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Guriga
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-muted-foreground hover:text-primary transition-colors">
                  Cuntada
                </Link>
              </li>
              <li>
                <Link to="/benefits" className="text-muted-foreground hover:text-primary transition-colors">
                  Faidoyinka
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-muted-foreground hover:text-primary transition-colors">
                  Sawirrada
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-muted-foreground hover:text-primary transition-colors">
                  Dalbo Kursi
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-bold text-foreground mb-6">
              La Xiriir
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-foreground">+252-63-7377219</p>
                  <p className="text-sm text-muted-foreground">WhatsApp & SMS</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Instagram className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-foreground">@zeynu-moh</p>
                  <p className="text-sm text-muted-foreground">Instagram</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-foreground">Muqdisho, Soomaaliya</p>
                  <p className="text-sm text-muted-foreground">Goobta</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-display font-bold text-foreground mb-6">
              Saacadaha Shaqada
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-foreground">Sabti - Khamiis</p>
                  <p className="text-sm text-muted-foreground">8:00 AM - 11:00 PM</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-foreground">Jimce</p>
                  <p className="text-sm text-muted-foreground">2:00 PM - 11:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Goljano Restaurant. Dhammaan xuquuqda way ilaalisan yihiin.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
