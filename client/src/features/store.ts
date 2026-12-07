
import { configureStore } from "@reduxjs/toolkit";
import cartReducer, { setCart } from "./cart/cartSlice";

interface CartState {
    items: {
        product: import("../types/product").Product;
        quantity: number;
    }[];
}

let activeCartKey = "cart_guest";

const getSavedCart = (key: string): CartState | undefined => {
    try {
        const savedCart = localStorage.getItem(key);

        if (!savedCart) return undefined;

        return JSON.parse(savedCart) as CartState;
    } catch {
        return undefined;
    }
};

const savedCart = getSavedCart(activeCartKey);

export const store = configureStore({
    reducer: {
        cart: cartReducer
    },
    preloadedState: savedCart
        ? { cart: savedCart }
        : undefined
});

// Switch between guest and individual user carts
export const setCartOwner = (userId: string | null) => {
    activeCartKey = userId
        ? `cart_${userId}`
        : "cart_guest";

    const cart = getSavedCart(activeCartKey);

    store.dispatch(setCart(cart ?? { items: [] }));
};

// Persist the currently active cart
store.subscribe(() => {
    const cart = store.getState().cart;

    localStorage.setItem(activeCartKey, JSON.stringify(cart));
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
