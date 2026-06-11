import starters from "@/assets/menu-starters.jpg";
import soups from "@/assets/menu-soups.jpg";
import main from "@/assets/menu-main.jpg";
import pasta from "@/assets/menu-pasta.jpg";
import pizza from "@/assets/menu-pizza.jpg";
import burgers from "@/assets/menu-burgers.jpg";
import desserts from "@/assets/menu-desserts.jpg";
import drinks from "@/assets/menu-drinks.jpg";
import chef from "@/assets/menu-chef.jpg";

export type MenuItem = {
  name: string;
  desc: string;
  price: string;
  veg?: boolean;
  rating?: number;
  image: string;
};

export const categoryImage: Record<string, string> = {
  Starters: starters,
  Soups: soups,
  "Main Course": main,
  "Breads & Rice": pasta,
  Tandoor: pizza,
  "Indo-Chinese": burgers,
  Desserts: desserts,
  Drinks: drinks,
  "Chef Specials": chef,
};

export const menu: Record<string, MenuItem[]> = {
  Starters: [
    { name: "Paneer Tikka Shashlik", desc: "Cottage cheese · bell peppers · smoky char", price: "₹420", veg: true, rating: 4.8, image: starters },
    { name: "Murgh Malai Kebab", desc: "Chicken · cashew cream · cardamom · saffron", price: "₹520", rating: 4.9, image: starters },
    { name: "Tandoori Jhinga", desc: "Tiger prawns · ajwain · hung curd marinade", price: "₹780", rating: 4.9, image: starters },
    { name: "Dahi Ke Kebab", desc: "Hung yogurt · roasted nuts · golden crust", price: "₹360", veg: true, rating: 4.7, image: starters },
  ],
  Soups: [
    { name: "Tamatar Dhaniya Shorba", desc: "Roasted tomato · coriander · charred chilli", price: "₹260", veg: true, rating: 4.7, image: soups },
    { name: "Murgh Yakhni", desc: "Slow-simmered chicken · whole spices · saffron", price: "₹340", rating: 4.8, image: soups },
    { name: "Lobster Malabari", desc: "Coastal lobster bisque · coconut · curry leaf", price: "₹680", rating: 4.9, image: soups },
  ],
  "Main Course": [
    { name: "Dal Makhani Royale", desc: "24-hour slow cooked · white butter · cream", price: "₹480", veg: true, rating: 5.0, image: main },
    { name: "Butter Chicken Aurélia", desc: "Tandoori chicken · tomato · fenugreek · cream", price: "₹620", rating: 5.0, image: main },
    { name: "Laal Maas", desc: "Rajasthani lamb · mathania chilli · ghee", price: "₹780", rating: 4.9, image: main },
    { name: "Paneer Lababdar", desc: "Cottage cheese · cashew gravy · kasuri methi", price: "₹540", veg: true, rating: 4.8, image: main },
    { name: "Goan Fish Curry", desc: "Kingfish · coconut · kokum · red chilli", price: "₹720", rating: 4.8, image: main },
  ],
  "Breads & Rice": [
    { name: "Truffle Garlic Naan", desc: "Hand-stretched · black truffle · garlic butter", price: "₹280", veg: true, rating: 4.9, image: pasta },
    { name: "Hyderabadi Dum Biryani", desc: "Aged basmati · saffron · slow-sealed handi", price: "₹580", rating: 5.0, image: pasta },
    { name: "Subz Awadhi Pulao", desc: "Garden vegetables · whole spices · ghee", price: "₹420", veg: true, rating: 4.7, image: pasta },
    { name: "Kashmiri Pulao", desc: "Saffron rice · dry fruits · pomegranate", price: "₹460", veg: true, rating: 4.7, image: pasta },
  ],
  Tandoor: [
    { name: "Sikandari Raan", desc: "Whole leg of lamb · 18-hour marinade · for two", price: "₹1,480", rating: 5.0, image: pizza },
    { name: "Tandoori Bharwan Aloo", desc: "Stuffed baby potatoes · nuts · paneer", price: "₹380", veg: true, rating: 4.7, image: pizza },
    { name: "Murgh Tandoori", desc: "Half chicken · classic red marinade · charcoal", price: "₹540", rating: 4.8, image: pizza },
  ],
  "Indo-Chinese": [
    { name: "Chilli Paneer Dragon", desc: "Wok-tossed · burnt garlic · spring onion", price: "₹420", veg: true, rating: 4.7, image: burgers },
    { name: "Chicken Manchurian", desc: "Crispy chicken · house manchurian sauce", price: "₹480", rating: 4.6, image: burgers },
    { name: "Hakka Noodles Supreme", desc: "Hand-pulled · veg · soy · chilli oil", price: "₹360", veg: true, rating: 4.6, image: burgers },
  ],
  Desserts: [
    { name: "Gulab Jamun Cheesecake", desc: "Rabri cream · saffron · pistachio dust", price: "₹340", veg: true, rating: 5.0, image: desserts },
    { name: "Shahi Tukda Royale", desc: "Saffron rabri · 24k gold leaf · rose", price: "₹320", veg: true, rating: 4.9, image: desserts },
    { name: "Kulfi Falooda Trio", desc: "Malai · pista · paan · rose vermicelli", price: "₹280", veg: true, rating: 4.8, image: desserts },
  ],
  Drinks: [
    { name: "Masala Chai Cocktail", desc: "Rum · cardamom · ginger · clove smoke", price: "₹620", veg: true, rating: 4.9, image: drinks },
    { name: "Rose Saffron Sangria", desc: "Red wine · rose · saffron · pomegranate", price: "₹680", veg: true, rating: 4.8, image: drinks },
    { name: "Aam Panna Smash", desc: "Raw mango · mint · gin · black salt", price: "₹540", veg: true, rating: 4.7, image: drinks },
    { name: "Filter Coffee Old Fashioned", desc: "Bourbon · jaggery · south Indian filter", price: "₹720", veg: true, rating: 4.9, image: drinks },
  ],
  "Chef Specials": [
    { name: "Maharaja Thali", desc: "12-course royal tasting · veg · for one", price: "₹2,400", veg: true, rating: 5.0, image: chef },
    { name: "Nawabi Lamb Galouti", desc: "100-spice melt-in-mouth kebab · ulte tawa", price: "₹980", rating: 5.0, image: chef },
    { name: "Whole Tandoori Pomfret", desc: "Coastal marinade · charcoal grilled · for two", price: "₹1,680", rating: 4.9, image: chef },
  ],
};
