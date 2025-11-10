
export interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  price: string;
  category: string;
}

export interface BasketItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  content: string;
  image?: string;
}
