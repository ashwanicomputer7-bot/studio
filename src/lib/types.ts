export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  dataAiHint?: string;
};

export type CartItem = {
  id: string;
  name:string;
  price: number;
  image: string;
  quantity: number;
};

export type User = {
  name: string;
  email: string;
  role: 'user' | 'admin';
};
