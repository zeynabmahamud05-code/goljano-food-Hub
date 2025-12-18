import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const rotatingTexts = [
  "Cunto Macaan",
  "Adeeg Fiican",
  "Jawiga Qurux Badan",
  "Qiime Jaban",
];

const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % rotatingTexts.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Goljano Restaurant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Tagline */}
          <p className="text-primary font-medium mb-4 tracking-wider uppercase animate-fade-in">
            Ku soo dhawoow
          </p>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground mb-6 animate-slide-up">
            Goljano
            <span className="block gradient-text">Restaurant</span>
          </h1>

          {/* Rotating Text */}
          <div className="h-12 md:h-16 flex items-center justify-center mb-8">
            <p
              className={`text-xl md:text-2xl lg:text-3xl text-muted-foreground transition-all duration-500 ${
                isAnimating
                  ? "opacity-0 transform -translate-y-4"
                  : "opacity-100 transform translate-y-0"
              }`}
            >
              {rotatingTexts[currentTextIndex]}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/menu">
              <Button variant="hero" size="xl">
                Arag Cuntada
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/booking">
              <Button variant="glass" size="xl">
                <Calendar className="w-5 h-5" />
                Dalbo Kursi
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-display font-bold text-primary">50+</p>
              <p className="text-sm text-muted-foreground mt-1">Cunto Nooc</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-display font-bold text-primary">5K+</p>
              <p className="text-sm text-muted-foreground mt-1">Macaamiil</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-display font-bold text-primary">4.9</p>
              <p className="text-sm text-muted-foreground mt-1">Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
