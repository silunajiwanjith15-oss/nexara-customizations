interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  colors: string[];
  brand?: string;
}

export const companyInfo = {
  name: "Next Cushion Works",
  tagline: "Transform Your Ride",
  about: "Premium car seat customization and design services. We turn your vision into reality with professional quality and attention to detail.",
  email: "kassameera.1987@gmail.com",
  whatsapp: "+94766264957",
  hours: "Mon-Fri 9am-6pm, Sat 10am-4pm, Closed Sunday"
};

export const products: Product[] = [
  {
    id: 1,
    name: "Beige & Black Seat Covers",
    description: "Premium comfort with elegant beige and black design. Perfect for any vehicle.",
    image: "/seat-cover-1.png",
    colors: ["Beige & Black"],
    brand: "SUZUKI"
  },
  {
    id: 2,
    name: "Red & Black Seat Covers",
    description: "Bold and stylish red with black accents. Premium quality leather material.",
    image: "/seat-cover-2.png",
    colors: ["Red & Black"],
    brand: "SUZUKI"
  },
  {
    id: 3,
    name: "Grey & Black Seat Covers",
    description: "Modern grey and black combination. Professional and sleek design.",
    image: "/seat-cover-3.png",
    colors: ["Grey & Black"],
    brand: "SUZUKI"
  },
  {
    id: 4,
    name: "Brown & Black Seat Covers",
    description: "Luxurious brown leather with black details. Premium craftsmanship.",
    image: "/seat-cover-4.png",
    colors: ["Brown & Black"],
    brand: "SUZUKI"
  },
  {
    id: 6,
    name: "Black & Beige Mazda Covers",
    description: "Perfect fit for Mazda vehicles. Elegant black and beige combination.",
    image: "/seat-cover-6.png",
    colors: ["Black & Beige"]
  }
];