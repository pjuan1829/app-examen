import { ImageSourcePropType } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export type Category = {
  id: string;
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
};

export type Product = {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  rating?: number;
  reviews?: number;
  image?: ImageSourcePropType; // Ej: require("../../assets/sirloin.png")
  restaurant?: string; // Local que publica la oferta
  description?: string; // Descripción larga para el detalle
  until?: string; // Hora límite, ej: "7:00 PM"
  units?: number; // Unidades que quedan
};

export const categories: Category[] = [
  { id: "1", name: "Hamburguesas", icon: "fast-food-outline" },
  { id: "2", name: "Panadería", icon: "nutrition-outline" },
  { id: "3", name: "Cafetería", icon: "cafe-outline" },
  { id: "4", name: "Restaurantes", icon: "restaurant-outline" },
];

export const featuredProducts: Product[] = [
  {
    id: "f1",
    title: "Sirloin Buffet",
    subtitle: "2x1 en Buffet de 3pm-6pm",
    price: 12,
    oldPrice: 24,
    discount: "50% off",
    rating: 4,
    reviews: 344,
    restaurant: "Sirloin",
    description:
      "Buffet 2x1 disponible por tiempo limitado. Aprovecha la oferta y reserva antes de que se agote la comida del día.",
    until: "6:00 PM",
    units: 5,
  },
  {
    id: "f2",
    title: "La Sierra",
    subtitle: "Promoción válida todos los jueves de 3pm-6pm",
    price: 10,
    oldPrice: 20,
    discount: "50% off",
    rating: 4,
    reviews: 56,
    restaurant: "La Sierra",
    description:
      "Promoción de los jueves en La Sierra. Comida preparada del día a mitad de precio, hasta agotar existencias.",
    until: "6:00 PM",
    units: 8,
  },
];

export const specialProducts: Product[] = [
  {
    id: "s1",
    title: "Hamburguesa en Applebee's",
    subtitle: "Promoción válida de 1pm-3pm",
    price: 1,
    oldPrice: 10,
    discount: "90% off",
    restaurant: "Applebee's",
    description:
      "Hamburguesa con papas disponible solo en el horario de la promoción. Reserva y retírala en el local.",
    until: "3:00 PM",
    units: 3,
  },
  {
    id: "s2",
    title: "Panadería Don Leo",
    subtitle: "Descuento válido de L a V de 1pm-3pm",
    price: 0.2,
    oldPrice: 0.25,
    discount: "20% off",
    restaurant: "Panadería Don Leo",
    description:
      "Pan fresco del día con descuento de lunes a viernes. Ideal para aprovechar lo que no se puede guardar.",
    until: "3:00 PM",
    units: 20,
  },
];

export const moreProducts: Product[] = [
  {
    id: "m1",
    title: "Panadería Don Bosco",
    subtitle: "12 dulces por 10, promo de 3pm-6pm",
    price: 10,
    oldPrice: 12,
    discount: "20% off",
    restaurant: "Panadería Don Bosco",
    description:
      "Caja de 12 dulces surtidos a precio de promoción, disponible en la tarde.",
    until: "6:00 PM",
    units: 6,
  },
  {
    id: "m2",
    title: "Starbucks Fest",
    subtitle: "Frappuccino 2x1 hasta agotar existencias",
    price: 5,
    oldPrice: 12,
    discount: "40% off",
    restaurant: "Starbucks",
    description:
      "Frappuccino 2x1 hasta agotar existencias. Reserva el tuyo desde la app.",
    until: "8:00 PM",
    units: 10,
  },
  {
    id: "m3",
    title: "Café del Día",
    subtitle: "2x1 en café de lunes a viernes",
    price: 5,
    oldPrice: 10,
    discount: "50% off",
    restaurant: "Café del Día",
    description:
      "Dos cafés por el precio de uno, de lunes a viernes, mientras haya existencias.",
    until: "7:00 PM",
    units: 12,
  },
];