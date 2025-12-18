import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, X } from "lucide-react";

const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800", alt: "Goljano Interior", category: "interior" },
  { id: 2, src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800", alt: "Hilib Ari", category: "food" },
  { id: 3, src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800", alt: "Burger Goljano", category: "food" },
  { id: 4, src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800", alt: "Restaurant View", category: "interior" },
  { id: 5, src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800", alt: "Pizza Special", category: "food" },
  { id: 6, src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800", alt: "Dining Area", category: "interior" },
  { id: 7, src: "https://images.unsplash.com/photo-1546173159-315724a31696?w=800", alt: "Fresh Juice", category: "drinks" },
  { id: 8, src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800", alt: "Kalluun", category: "food" },
  { id: 9, src: "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=800", alt: "Kitchen", category: "interior" },
  { id: 10, src: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800", alt: "Shaah", category: "drinks" },
  { id: 11, src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800", alt: "Bariis", category: "food" },
  { id: 12, src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800", alt: "Fine Dining", category: "interior" },
];

const categories = [
  { id: "all", name: "Dhammaan" },
  { id: "food", name: "Cuntada" },
  { id: "drinks", name: "Cabitaanka" },
  { id: "interior", name: "Gudaha" },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = activeCategory === "all"
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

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
                Sawirrada <span className="gradient-text">Goljano</span>
              </h1>
              <p className="text-muted-foreground mt-2">Arag goobta iyo cuntadayada</p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
                onClick={() => setSelectedImage(image.src)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300 flex items-center justify-center">
                  <p className="text-foreground font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery"
            className="max-w-full max-h-[90vh] rounded-2xl object-contain"
          />
        </div>
      )}

      <Footer />
    </main>
  );
};

export default Gallery;
