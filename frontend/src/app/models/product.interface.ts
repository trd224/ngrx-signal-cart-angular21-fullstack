export interface IProduct {
  _id: string
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  images: string[];
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}