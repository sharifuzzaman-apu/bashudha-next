export type Category = 'সব' | 'নারী' | 'শিশু' | 'নতুন সংগ্রহ';

export interface Product {
  id: string;
  name: string;
  category: 'নারী' | 'শিশু' | 'নতুন সংগ্রহ' | 'অন্যান্য';
  price: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  location: string;
}
