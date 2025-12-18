import { Utensils, Clock, Shield, Heart, Star, Users } from "lucide-react";

const benefits = [
  {
    icon: Utensils,
    title: "Cunto Cusub",
    description: "Waxaan adeegsannaa walxo cusub oo tayo sare leh si aan kuugu diyaarino cunto macaan.",
  },
  {
    icon: Clock,
    title: "Adeeg Degdeg Ah",
    description: "Cuntadaada waxay kuu taali doontaa waqti gaaban gudihiis. Ma sugto waqti dheer.",
  },
  {
    icon: Shield,
    title: "Nadaafad",
    description: "Jikada iyo goobta wax cunista waxay u hoggaansamaan heerarka nadaafadda.",
  },
  {
    icon: Heart,
    title: "Dhadhan Gaar Ah",
    description: "Cuntadayada waxay leedahay dhadhan gaar ah oo kale la'aan oo aad ku raaxaysato.",
  },
  {
    icon: Star,
    title: "Tayo Sare",
    description: "Waxaan dammaanad qaadeynaa tayada cuntada iyo adeegga aan bixino.",
  },
  {
    icon: Users,
    title: "Shaqaale Fiican",
    description: "Shaqaalahayaga waa kuwo tababaran oo si fiican kuugu adeegi kara.",
  },
];

const Benefits = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 tracking-wider uppercase">
            Maxaa Nagu Gaar Ah
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Faidoyinka <span className="gradient-text">Goljano</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Waxaan ku dadaaleynaa in aan macaamiishayada siino waayo-aragnimo cunto oo aan la iloobi karin.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
