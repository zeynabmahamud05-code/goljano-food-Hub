import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

const menuCategories = [
  {
    id: "fastfood",
    title: "Fast Food",
    description: "Cunto degdeg ah oo macaan",
    link: "/menu/fastfood",
    gradient: "from-primary/20 to-accent/20",
  },
  {
    id: "drinks",
    title: "Cabitaanka",
    description: "Sharaabo qabow iyo kuluul",
    link: "/menu/drinks",
    gradient: "from-accent/20 to-primary/20",
  },
  {
    id: "main",
    title: "Cuntada Waaweyn",
    description: "Cunto dhaqameedka Soomaalida",
    link: "/menu/main",
    gradient: "from-warm-gold/20 to-primary/20",
  },
];

const featuredItems: MenuItem[] = [
  {
    id: 1,
    name: "Hilib Ari",
    description: "Hilib ari macaan oo la dubay, khudaar iyo bariis la raaciyay",
    price: "$15",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400",
    category: "main",
  },
  {
    id: 2,
    name: "Burger Goljano",
    description: "Burger weyn oo hilib lo'aad ah, salad iyo french fries",
    price: "$8",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "fastfood",
  },
  {
    id: 3,
    name: "Shaah Cadays",
    description: "Shaah macaan oo caano la raaciyay",
    price: "$2",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400",
    category: "drinks",
  },
  {
    id: 4,
    name: "Pizza Special",
    description: "Pizza weyn oo topping badan leh",
    price: "$12",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
    category: "fastfood",
  },
];

const MenuSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 tracking-wider uppercase">
            Menu-ga
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Cuntadayada <span className="gradient-text">Macaan</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ku raaxayso cuntada ugu macaan ee Muqdisho. Waxaan ku diyaarinaa cunto cusub oo dhadhan fiican leh.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {menuCategories.map((category) => (
            <Link
              key={category.id}
              to={category.link}
              className="group glass-card rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-6`}>
                <span className="text-2xl">🍽️</span>
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              <p className="text-muted-foreground mb-4">{category.description}</p>
              <div className="flex items-center text-primary font-medium">
                Arag dhammaan
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Featured Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl overflow-hidden group hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                  {item.price}
                </div>
              </div>
              <div className="p-5">
                <h4 className="text-lg font-display font-bold text-foreground mb-2">
                  {item.name}
                </h4>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to="/menu">
            <Button variant="hero" size="lg">
              Arag Menu-ga Oo Dhan
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
