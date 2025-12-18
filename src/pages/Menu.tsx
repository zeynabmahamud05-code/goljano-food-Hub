import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Plus, Minus, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const allMenuItems: MenuItem[] = [
  // Fast Food
  { id: 1, name: "Burger Goljano", description: "Burger weyn oo hilib lo'aad ah, salad iyo french fries", price: 8, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", category: "fastfood" },
  { id: 2, name: "Pizza Special", description: "Pizza weyn oo topping badan leh", price: 12, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", category: "fastfood" },
  { id: 3, name: "Chicken Wings", description: "Baalasha digaagga oo la shiillay", price: 7, image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400", category: "fastfood" },
  { id: 4, name: "French Fries", description: "Baradho la shiillay oo crispi ah", price: 3, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400", category: "fastfood" },
  { id: 5, name: "Hot Dog", description: "Hot dog macaan oo mustard iyo ketchup leh", price: 4, image: "https://images.unsplash.com/photo-1612392062631-94f87f2c9bd4?w=400", category: "fastfood" },
  { id: 6, name: "Shawarma", description: "Shawarma hilib digaag ama lo'aad", price: 6, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400", category: "fastfood" },
  
  // Drinks
  { id: 7, name: "Shaah Cadays", description: "Shaah macaan oo caano la raaciyay", price: 2, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400", category: "drinks" },
  { id: 8, name: "Juice Mango", description: "Casiir cambe cusub", price: 3, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400", category: "drinks" },
  { id: 9, name: "Smoothie Strawberry", description: "Smoothie strawberry iyo caano", price: 4, image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400", category: "drinks" },
  { id: 10, name: "Qaxwo", description: "Bun Soomaali cusub", price: 2, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400", category: "drinks" },
  { id: 11, name: "Biyo Mineral", description: "Biyo nadiif ah", price: 1, image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400", category: "drinks" },
  { id: 12, name: "Pepsi/Coca Cola", description: "Cabitaan qabow", price: 1.5, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400", category: "drinks" },
  
  // Main Dishes
  { id: 13, name: "Hilib Ari", description: "Hilib ari macaan oo la dubay, khudaar iyo bariis la raaciyay", price: 15, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400", category: "main" },
  { id: 14, name: "Bariis Hilib", description: "Bariis macaan oo hilib la raaciyay", price: 10, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400", category: "main" },
  { id: 15, name: "Suugo Suqaar", description: "Suugo macaan oo suqaar leh, baasto la raaciyay", price: 8, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400", category: "main" },
  { id: 16, name: "Kalluun", description: "Kalluun cusub oo la shiillay", price: 12, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", category: "main" },
  { id: 17, name: "Digaag Roasted", description: "Digaag oo dhan la dubay, khudaar la raaciyay", price: 11, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400", category: "main" },
  { id: 18, name: "Canjeero iyo Suugo", description: "Canjeero Soomaali cusub oo suugo la raaciyay", price: 5, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", category: "main" },
];

const categories = [
  { id: "all", name: "Dhammaan" },
  { id: "fastfood", name: "Fast Food" },
  { id: "drinks", name: "Cabitaanka" },
  { id: "main", name: "Cuntada Waaweyn" },
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);

  const filteredItems = activeCategory === "all" 
    ? allMenuItems 
    : allMenuItems.filter(item => item.category === activeCategory);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === item.id);
      if (existing) {
        return prev.map(c => 
          c.item.id === item.id 
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    toast.success(`${item.name} waa lagu daray liiska`);
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(c => 
          c.item.id === itemId 
            ? { ...c, quantity: c.quantity - 1 }
            : c
        );
      }
      return prev.filter(c => c.item.id !== itemId);
    });
  };

  const getItemQuantity = (itemId: number) => {
    return cart.find(c => c.item.id === itemId)?.quantity || 0;
  };

  const totalPrice = cart.reduce((sum, c) => sum + (c.item.price * c.quantity), 0);
  const totalItems = cart.reduce((sum, c) => sum + c.quantity, 0);

  const handleOrder = () => {
    if (cart.length === 0) {
      toast.error("Liiska waa madhan yahay");
      return;
    }

    const orderItems = cart.map(c => `${c.item.name} x${c.quantity} - $${c.item.price * c.quantity}`).join('\n');
    const message = `Dalbo Cunto - Goljano Restaurant\n\n${orderItems}\n\nWadarta: $${totalPrice}`;
    
    const smsUrl = `sms:+252637377219?body=${encodeURIComponent(message)}`;
    window.location.href = smsUrl;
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
                Menu-ga <span className="gradient-text">Cuntada</span>
              </h1>
              <p className="text-muted-foreground mt-2">Dooro cuntada aad rabto</p>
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

          {/* Menu Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(item => {
              const quantity = getItemQuantity(item.id);
              return (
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
                      ${item.price}
                    </div>
                  </div>
                  <div className="p-5">
                    <h4 className="text-lg font-display font-bold text-foreground mb-2">
                      {item.name}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    
                    {quantity === 0 ? (
                      <Button 
                        variant="default" 
                        className="w-full"
                        onClick={() => addToCart(item)}
                      >
                        <Plus className="w-4 h-4" />
                        Ku Dar
                      </Button>
                    ) : (
                      <div className="flex items-center justify-between">
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="text-lg font-bold text-foreground">{quantity}</span>
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => addToCart(item)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Floating Cart */}
          {cart.length > 0 && (
            <div className="fixed bottom-6 left-4 right-4 md:left-auto md:right-8 md:w-auto z-50">
              <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-6 glow-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{totalItems} shay</p>
                    <p className="text-xl font-bold text-foreground">${totalPrice.toFixed(2)}</p>
                  </div>
                </div>
                <Button variant="hero" onClick={handleOrder}>
                  Dalbo Hadda
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default Menu;
