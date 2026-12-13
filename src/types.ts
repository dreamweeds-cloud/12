export interface MenuItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  tags?: string[];
}

export interface OrderItem {
  menuId: string;
  menuName: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  note?: string; // e.g. "ICE/HOT", "덜 달게"
}

export interface Order {
  id: string;
  sessionId: string;
  userName: string;
  department?: string;
  items: OrderItem[];
  totalPrice: number;
  note?: string;
  createdAt: string;
  status?: 'pending' | 'confirmed' | 'completed';
}

export interface OrderSession {
  id: string;
  title: string;
  description?: string;
  organizer: string;
  targetDate?: string;
  budgetPerPerson?: number;
  isActive: boolean;
  createdAt: string;
}

export interface AggregatedItem {
  menuId: string;
  menuName: string;
  price: number;
  totalQuantity: number;
  totalPrice: number;
  imageUrl?: string;
  orderedBy: {
    userName: string;
    department?: string;
    quantity: number;
    note?: string;
  }[];
}
