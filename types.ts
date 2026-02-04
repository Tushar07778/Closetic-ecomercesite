

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export type WeddingRole = 'Bride' | 'Groom' | 'Mother' | 'Father' | 'Sister' | 'Brother';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  weddingRole: WeddingRole;
  image: string;
  images?: string[]; // Additional views for the gallery
  isNew?: boolean;
  details?: string[];
  composition?: string;
  reviews?: Review[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

export interface User {
  uid: string;
  firstName: string;
  lastName?: string;
  email: string;
  photoURL?: string;
  tier?: 'Silver' | 'Gold' | 'Platinum';
  memberSince?: string;
}

export enum AuthTab {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP'
}

export enum Page {
  HOME = 'HOME',
  SHOP = 'SHOP',
  JOURNAL = 'JOURNAL',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  AUTH = 'AUTH',
  DASHBOARD = 'DASHBOARD',
  ADMIN = 'ADMIN',
  CHECKOUT = 'CHECKOUT'
}

