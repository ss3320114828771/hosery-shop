import { Product, User } from './types';

export const ownerInfo: User = {
  name: "Hafiz Syed Sajid Hussain",
  phone: "0308 4591993",
  email: "sajidsyedhafizsajidsyed@gmail.com",
  address: "Village Adlana, Tehsil Bhawana, District Chiniot"
};

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Product 1",
    price: 2999,
    description: "High-quality premium product with advanced features",
    image: "/n1.jpeg",
    category: "Premium"
  },
  {
    id: 2,
    name: "Luxury Item 2",
    price: 3999,
    description: "Luxury grade item with exquisite design",
    image: "/n2.jpeg",
    category: "Luxury"
  },
  {
    id: 3,
    name: "Exclusive Product 3",
    price: 4999,
    description: "Exclusive limited edition product",
    image: "/n3.jpeg",
    category: "Exclusive"
  },
  {
    id: 4,
    name: "Special Edition 4",
    price: 5999,
    description: "Special edition with unique features",
    image: "/n4.jpeg",
    category: "Special"
  },
  {
    id: 5,
    name: "Deluxe Product 5",
    price: 6999,
    description: "Deluxe version with premium materials",
    image: "/n5.jpeg",
    category: "Deluxe"
  },
  {
    id: 6,
    name: "Ultimate Product 6",
    price: 7999,
    description: "Ultimate product with all features included",
    image: "/n6.jpeg",
    category: "Ultimate"
  }
];