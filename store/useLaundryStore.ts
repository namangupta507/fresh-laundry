import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ServiceItem {
    id: string;
    name: string;
    price: number;
    icon: string;
}

interface CartItem extends ServiceItem {
    quantity: number;
}

interface LaundryStore {
    cart: CartItem[];
    addToCart: (item: ServiceItem) => void;
    removeFromCart: (id: string) => void;
    cartTotal: () => number;
    clearCart: () => void;
}

export const useLaundryStore = create<LaundryStore>()(
    persist(
        (set, get) => ({
            cart: [],

            addToCart: (item) => set((state) => {
                const existingItem = state.cart.find((c) => c.id === item.id);
                if (existingItem) {
                    return {
                        cart: state.cart.map((c) =>
                            c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
                        )
                    };
                }
                return { cart: [...state.cart, { ...item, quantity: 1 }] };
            }),

            removeFromCart: (id) => set((state) => ({
                cart: state.cart.filter((c) => c.id !== id)
            })),

            clearCart: () => set({ cart: [] }),

            cartTotal: () => {
                return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            }
        }),
        {
            name: 'laundry-cart-storage', // The key used in localStorage
        }
    )
);