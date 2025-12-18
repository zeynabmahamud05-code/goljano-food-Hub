import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, Users, Phone, Send } from "lucide-react";
import { toast } from "sonner";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      toast.error("Fadlan buuxi dhammaan meelaha lagama maarmaanka ah");
      return;
    }

    // Create message for SMS
    const message = `Dalbo Kursi - Goljano Restaurant
Magac: ${formData.name}
Telefoon: ${formData.phone}
Taariikh: ${formData.date}
Waqti: ${formData.time}
Dadka: ${formData.guests}
${formData.notes ? `Faallo: ${formData.notes}` : ""}`;

    // Open SMS app with pre-filled message
    const smsUrl = `sms:+252637377219?body=${encodeURIComponent(message)}`;
    window.location.href = smsUrl;

    toast.success("Waa laguu furaya app-ka farriinta. Fadlan dir farriinta.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-20 bg-background" id="booking">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-2 tracking-wider uppercase">
              Dalbo Hadda
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Dalbo <span className="gradient-text">Kursigaaga</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Buuxi foomka hoose si aad u dalbato kursi. Waxaan kula soo xiriiri doonaa si aan u xaqiijino dalbashada.
            </p>
          </div>

          {/* Booking Form */}
          <div className="glass-card rounded-3xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground">
                    Magacaaga *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Gali magacaaga"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-secondary/50 border-border h-12"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Telefoonka *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+252-XX-XXXXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-secondary/50 border-border h-12"
                    required
                  />
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Taariikhda *
                  </Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="bg-secondary/50 border-border h-12"
                    required
                  />
                </div>

                {/* Time */}
                <div className="space-y-2">
                  <Label htmlFor="time" className="text-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Waqtiga *
                  </Label>
                  <Input
                    id="time"
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="bg-secondary/50 border-border h-12"
                    required
                  />
                </div>

                {/* Guests */}
                <div className="space-y-2">
                  <Label htmlFor="guests" className="text-foreground flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Tirada Dadka
                  </Label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full h-12 px-3 rounded-lg bg-secondary/50 border border-border text-foreground"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Qof" : "Qof"}
                      </option>
                    ))}
                    <option value="10+">10+ Qof</option>
                  </select>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-foreground">
                    Faallo (Ikhtiyaari)
                  </Label>
                  <Input
                    id="notes"
                    name="notes"
                    placeholder="Wax kale oo aad rabto"
                    value={formData.notes}
                    onChange={handleChange}
                    className="bg-secondary/50 border-border h-12"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button type="submit" variant="hero" size="xl" className="w-full">
                  <Send className="w-5 h-5" />
                  Dir Dalbashada
                </Button>
              </div>

              <p className="text-center text-sm text-muted-foreground">
                Marka aad gujiso badhanka, waxaa laguu furi doonaa app-ka farriinta si aad noogu dirto dalbashada.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
