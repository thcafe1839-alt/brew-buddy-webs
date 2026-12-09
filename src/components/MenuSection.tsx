import { useState } from "react";
import { UtensilsCrossed, Coffee, Cake } from "lucide-react";
type MenuCategory = "food" | "beverage" | "cakes";
interface MenuItem {
  name: string;
  description?: string;
  price: string;
  tag?: string;
  sizes?: {
    size: string;
    price: string;
  }[];
}
interface MenuSubcategory {
  title: string;
  items: MenuItem[];
  note?: string;
}
const H = "❤";
const foodMenu: MenuSubcategory[] = [{
  title: "Breakfast Classics",
  items: [
    { name: "Toast with Choice of Spread", description: "Sourdough/Fruit toast/Croissant/Gluten-Free with butter/strawberry jam/marmalade/vegemite", price: "$9.50" },
    { name: "Eggs on Toast (GFO)", description: "Eggs your way on sourdough toast, butter on side. +add bacon ($6)", price: "$16.50" },
    { name: "Toasties (Sourdough/Croissant/G-Free)", description: "Bacon/Ham, cheese, tomato", price: "$15.90" },
    { name: "Eggs Benny (GFO)", description: "Poached eggs, sautéed spinach, grilled asparagus, topped with hollandaise sauce on Turkish. +add bacon or ham or chorizo ($6) +add smoked salmon ($6.5)", price: "$20.50" },
    { name: "Big Bruschetta (GFO)", description: "Halloumi, poached egg, pesto & tomato salsa, avocado with balsamic glaze & olive oil with sourdough", price: "$24.90" },
    { name: "Smashed Avo (GFO/V)", description: "Smashed avocado, poached egg with olive oil, fetta & tomato salsa, sprinkle of dukkah, beetroot spread, lemon wedge with sourdough", price: "$24.90", tag: H },
    { name: "Fritters Hill (GFO)", description: "Housemade corn fritters, smashed avocado, poached egg, pesto & tomato salsa, roquette with beetroot spread. +add bacon or chorizo ($6)", price: "$23.90", tag: H },
    { name: "Omelette", description: "3 eggs with toast on side — Ham & Cheese / Mushroom & Spinach / Chorizo & Avocado", price: "$20.90" },
  ]
}, {
  title: "Signature Dishes",
  items: [
    { name: "1839 Feast", description: "Eggs your way, bacon, hashbrown, avocado, grilled tomato, halloumi, pork sausages, mushroom & tomato chutney with a toast", price: "$33.90", tag: H },
    { name: "Shakshuka (GFO)", description: "A hearty bowl of spiced tomato and capsicum sauce, topped with soft-poached egg, creamy avocado, fresh baby spinach and crushed feta, served with crusty toast", price: "$21.90", tag: H },
    { name: "Turkish Eggs (Cilbir)", description: "Soft poached eggs nestled in creamy garlic yoghurt with smokey tomato and pepper sauce, finished with spicy chilli oil & fresh herbs on Turkish toast", price: "$20.90", tag: H },
  ]
}, {
  title: "Sweet Treats",
  items: [
    { name: "Biscoff Pancake", description: "Triple stack pancakes with seasonal berries, banana, Lotus Biscoff biscuit & maple syrup. +add vanilla ice-cream ($3)", price: "$22.50", tag: H },
    { name: "Pistachio Pancake", description: "Triple stack pancakes with seasonal berries, banana, crushed pistachio. +add vanilla ice-cream ($3)", price: "$22.50", tag: H },
    { name: "Wafflicious", description: "Authentic Belgian waffle, fresh berries, walnuts and vanilla ice-cream with choice of sauce (biscoff/pistachio/maple)", price: "$19.90" },
    { name: "French Toast", description: "Brioche toast with fresh seasonal berries, berry couli, housemade berry compote & mascarpone", price: "$20.90", tag: H },
    { name: "Granola Bowl", description: "Creamy vanilla yoghurt, crunchy granola, honey, housemade berry compote, seasonal berries and fruit", price: "$16.50" },
  ]
}, {
  title: "Breaky Burgers",
  note: "Turkish/Brioche bun",
  items: [
    { name: "Bacon & Egg (GFO)", description: "Bacon, fried egg, tomato, rocket, garlic aioli & tom relish", price: "$22.90" },
    { name: "Halloumi & Egg (GFO)", description: "Halloumi, fried egg, avocado, rocket, garlic aioli & relish", price: "$23.90" },
    { name: "Hash-Stack (V)", description: "Hashbrown, bacon, fried egg, aioli, rocket, tasty cheese and relish", price: "$24.90", tag: H },
  ]
}, {
  title: "Bowls & Salads",
  items: [
    { name: "Super Bowl (GFO/V)", description: "Fresh spinach, organic quinoa, grilled asparagus, roasted pumpkin, avocado, beetroot dip, grilled halloumi & tomato salsa with a toast", price: "$26.90" },
    { name: "Chicken & Avocado Salad (GFO)", description: "Grilled chicken, grilled asparagus, avocado, roasted pumpkin, cucumber, cherry tomato, mix leaves with extra virgin olive oil & drizzle of balsamic glaze", price: "$26.90", tag: H },
    { name: "Pumpkin & Fetta Bowl (V)", description: "Roast pumpkin, rocket, marinated fetta, avocado, walnut, organic quinoa, mixed pepita and nuts, drizzled with balsamic glaze & olive oil", price: "$24.90", tag: H },
  ]
}, {
  title: "Kids Menu",
  note: "$14.90 each",
  items: [
    { name: "Kids Bacon & Egg (Poached) on Toast", price: "$14.90" },
    { name: "Kids Pancake", description: "Strawberry & maple", price: "$14.90" },
    { name: "Kids Waffle", description: "Choc sauce & ice-cream", price: "$14.90" },
  ]
}];
const cakesMenu: MenuSubcategory[] = [{
  title: "Cakes & Pastries",
  items: [{
    name: "Portuguese Tart",
    price: "$4.20"
  }, {
    name: "Chocolate Muffin",
    price: "$4.90"
  }, {
    name: "Blueberry Muffin",
    price: "$4.90"
  }, {
    name: "Chocolate Brownie (GF)",
    price: "$5.00"
  }, {
    name: "Caramel Slice (GF)",
    price: "$6.90"
  }, {
    name: "Carrot Cake",
    price: "$6.90"
  }, {
    name: "Hummingbird Cake",
    price: "$6.90"
  }, {
    name: "Plain Croissant",
    price: "$9.50"
  }, {
    name: "Almond Croissant",
    price: "$8.90"
  }, {
    name: "Assorted Cheesecake",
    price: "$6.90"
  }]
}];
const sz = (s: string, m: string) => [{ size: "Cup/Sml", price: s }, { size: "Mug/Med", price: m }];
const p = (name: string, price: string, description?: string): MenuItem => ({ name, price, description });
const beverageMenu: MenuSubcategory[] = [{
  title: "Coffee",
  note: "Extra shot, decaf, all alternative milks, any syrups add ons ($1.0)",
  items: [
    { name: "Latte", sizes: sz("$5.00", "$6.20"), price: "" },
    { name: "Flat White", sizes: sz("$5.00", "$6.20"), price: "" },
    { name: "Cappuccino", sizes: sz("$5.00", "$6.20"), price: "" },
    { name: "Long Black", sizes: sz("$4.80", "$5.80"), price: "" },
    { name: "Mocha", sizes: sz("$5.60", "$6.60"), price: "" },
    { name: "Dirty Chai", sizes: sz("$5.60", "$6.60"), price: "" },
    { name: "Biscoff Latte", sizes: sz("$5.60", "$6.60"), price: "" },
    { name: "Pistachio Latte", sizes: sz("$5.60", "$6.60"), price: "" },
    p("Espresso / Macchiato / Short Black", "$4.00"),
    p("Piccolo Latte / Long Macchiato", "$4.60"),
  ]
}, {
  title: "Iced Drinks",
  items: [
    p("Afogato", "$5.20"), p("Iced Long Black", "$6.20"), p("Iced Latte", "$7.00"),
    p("Iced Chai / Choc / Coffee", "$7.60"), p("Iced Mocha / Dirty Chai", "$8.00"),
    p("Iced Matcha", "$8.50"), p("Iced Strawberry Matcha", "$8.90"),
    p("Iced Biscoff Latte", "$8.90"), p("Iced Pistachio Latte", "$8.90"),
  ]
}, {
  title: "Non-Coffee",
  items: [
    { name: "Hot Chocolate", sizes: sz("$5.00", "$6.20"), price: "" },
    { name: "Chai Latte", sizes: sz("$5.00", "$6.20"), price: "" },
    { name: "Matcha Latte", sizes: sz("$5.50", "$6.50"), price: "" },
    { name: "Beetroot Latte", sizes: sz("$5.50", "$6.50"), price: "" },
    { name: "Turmeric Latte", sizes: sz("$5.50", "$6.50"), price: "" },
    p("Kids Hot Chocolate", "$4.60"),
  ]
}, {
  title: "Tea",
  note: "Cup $4.20 / Mug $4.70 / Pot $5.20",
  items: [
    p("English Breakfast", ""), p("Earl Grey", ""), p("Peppermint", ""),
    p("Green Tea", ""), p("Lemon & Ginger", ""), p("Baby Chino", "$2.50"),
  ]
}, {
  title: "Fresh Juices",
  note: "BESA Juices $7.50 each",
  items: ["Apple", "Apple-Strawberry", "Orange", "Multivitamin", "Green"].map(n => p(n, "$7.50")),
}, {
  title: "Milkshakes",
  note: "$8.50 each",
  items: [...["Vanilla", "Caramel", "Strawberry", "Chocolate", "Coffee"].map(n => p(n, "$8.50")), p("Kids Milkshake", "$4.90")],
}, {
  title: "Smoothies",
  note: "$11.00 each",
  items: ["Mango Tango", "Dragonfruit", "Tropical", "Banana-Rama", "Mixed Berries"].map(n => p(n, "$11.00")),
}, {
  title: "From The Fridge",
  items: [
    p("Spring Water", "$3.90"), p("Coke / Coke Zero (Can)", "$4.00"), p("Fanta / Lemonade (Can)", "$4.00"),
    p("Ginger Beer", "$4.90"), p("Iced Tea (Peach/Lemon)", "$4.90"), p("Sparkling (San Pellegrino)", "$4.90"),
    p("Kids Apple Juice", "$3.90"),
  ]
}];
const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("food");
  const currentMenu = activeCategory === "food" ? foodMenu : activeCategory === "beverage" ? beverageMenu : cakesMenu;
  return <section id="menu" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Our Menu
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mb-4">
            Food & Beverages
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            Crafted with passion, served with love. Available 8am - 3pm.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setActiveCategory("food")} className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${activeCategory === "food" ? "bg-primary text-primary-foreground shadow-lg" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
              <UtensilsCrossed className="w-4 h-4" />
              Food
            </button>
            <button onClick={() => setActiveCategory("beverage")} className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${activeCategory === "beverage" ? "bg-primary text-primary-foreground shadow-lg" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
              <Coffee className="w-4 h-4" />
              Drinks
            </button>
            <button onClick={() => setActiveCategory("cakes")} className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${activeCategory === "cakes" ? "bg-primary text-primary-foreground shadow-lg" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
              <Cake className="w-4 h-4" />
              Cakes & Pastries
            </button>
          </div>
        </div>

        {/* Menu Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {currentMenu.map(subcategory => <div key={subcategory.title} className="bg-secondary/30 rounded-2xl p-6 md:p-8">
              <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-2">
                {subcategory.title}
              </h3>
              {subcategory.note && <p className="text-accent text-sm italic mb-4">
                  {subcategory.note}
                </p>}
              <div className="space-y-4">
                {subcategory.items.map(item => <div key={item.name} className="border-b border-border/50 pb-3 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground">
                            {item.name}
                          </span>
                          {item.tag && <span className="text-accent text-sm" aria-label="Favourite">{item.tag}</span>}
                        </div>
                        {item.description && <p className="text-muted-foreground text-sm mt-1">
                            {item.description}
                          </p>}
                      </div>
                      <div className="text-right shrink-0">
                        {item.sizes ? <div className="space-y-1">
                            {item.sizes.map(s => <div key={s.size} className="text-sm">
                                <span className="text-muted-foreground">
                                  {s.size}:
                                </span>{" "}
                                <span className="text-accent font-medium">
                                  {s.price}
                                </span>
                              </div>)}
                          </div> : item.price ? <span className="text-accent font-semibold">
                            {item.price}
                          </span> : null}
                      </div>
                    </div>
                  </div>)}
              </div>
            </div>)}
        </div>

        {/* Surcharge Note */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm italic">
            15% surcharge applies on all bills on Sundays & Public Holidays
          </p>
        </div>
      </div>
    </section>;
};
export default MenuSection;