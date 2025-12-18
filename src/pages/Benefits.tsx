import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Utensils, Clock, Shield, Heart, Star, Users, Leaf, Award } from "lucide-react";

const benefits = [
  {
    icon: Utensils,
    title: "Cunto Cusub",
    description: "Waxaan adeegsannaa walxo cusub oo tayo sare leh si aan kuugu diyaarino cunto macaan. Cuntada maalin walba waa la diyaariyaa si cusub.",
    color: "from-primary/20 to-accent/20",
  },
  {
    icon: Clock,
    title: "Adeeg Degdeg Ah",
    description: "Cuntadaada waxay kuu taali doontaa waqti gaaban gudihiis. Ma sugto waqti dheer. Waxaan kugu soo gaadhsiinaa guriga haddii aad rabto.",
    color: "from-accent/20 to-primary/20",
  },
  {
    icon: Shield,
    title: "Nadaafad",
    description: "Jikada iyo goobta wax cunista waxay u hoggaansamaan heerarka nadaafadda ugu sarreeya. Waxaan hubinnaa in wax walba nadiif yihiin.",
    color: "from-primary/20 to-accent/20",
  },
  {
    icon: Heart,
    title: "Dhadhan Gaar Ah",
    description: "Cuntadayada waxay leedahay dhadhan gaar ah oo kale la'aan oo aad ku raaxaysato. Qaybta sanka-waran ayaa cuntada noo diyaarisa.",
    color: "from-accent/20 to-primary/20",
  },
  {
    icon: Star,
    title: "Tayo Sare",
    description: "Waxaan dammaanad qaadeynaa tayada cuntada iyo adeegga aan bixino. Haddii aadan ku qanacsanayn, waan kuu badalnaa.",
    color: "from-primary/20 to-accent/20",
  },
  {
    icon: Users,
    title: "Shaqaale Fiican",
    description: "Shaqaalahayaga waa kuwo tababaran oo si fiican kuugu adeegi kara. Waxay si qurux badan kuugu soo dhaweyaan.",
    color: "from-accent/20 to-primary/20",
  },
  {
    icon: Leaf,
    title: "Walxo Dabiici Ah",
    description: "Waxaan adeegsannaa walxo dabiici ah oo caafimaad leh. Ma adeegsanno waxyaabo kimikaal ah ama preservatives.",
    color: "from-primary/20 to-accent/20",
  },
  {
    icon: Award,
    title: "Waayo-aragnimo",
    description: "In ka badan 10 sano oo waayo-aragnimo ah oo cunto karinta dhaqanka Soomaalida. Waxaan ku taqaannaa waxa macaamiishu rabaan.",
    color: "from-accent/20 to-primary/20",
  },
];

const BenefitsPage = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex items-center gap-4 mb-12">
            <Link to="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Faidoyinka <span className="gradient-text">Goljano</span>
              </h1>
              <p className="text-muted-foreground mt-2">Maxaa nagu gaar ah</p>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="glass-card rounded-3xl p-8 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <p className="text-xl text-muted-foreground mb-6">
              Ma diyaar baad u tahay inaad tijaabiso cuntadayada macaan?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/menu">
                <Button variant="hero" size="xl">
                  Arag Menu-ga
                </Button>
              </Link>
              <Link to="/booking">
                <Button variant="outline" size="xl">
                  Dalbo Kursi
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default BenefitsPage;
