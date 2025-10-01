import { PropertyProps } from "@/interfaces/index";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Modern Apartment",
    description: "A cozy apartment in the city center with modern facilities.",
    image: "https://via.placeholder.com/600x400",
    rating: 4.5,
    address: { city: "Accra", country: "Ghana" },
    category: ["WiFi", "Air conditioning", "Kitchen", "Parking"],
    price: 120,
    reviews: [
      {
        name: "John Doe",
        avatar: "https://i.pravatar.cc/100?img=1",
        rating: 5,
        comment: "Great stay, very clean and well-located!",
      },
      {
        name: "Jane Smith",
        avatar: "https://i.pravatar.cc/100?img=2",
        rating: 4,
        comment: "Nice apartment, but could use more kitchen utensils.",
      },
    ],
  },
];
