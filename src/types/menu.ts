export interface MenuItem {
  id: string;
  name: string;
  price: number;
  available: boolean;
  description: string;
  imageUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
}

export interface MenuData {
  categories: Category[];
}

export type IconName = 
  | 'coffee'
  | 'cup-soda'
  | 'glass-water'
  | 'ice-cream-cone'
  | 'grape'
  | 'martini'
  | 'cake-slice'
  | 'wind'
  | 'gamepad-2';