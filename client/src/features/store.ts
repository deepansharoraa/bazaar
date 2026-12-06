import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cart/cartSlice";


let preloadedState;

try {
    const savedCart = localStorage.getItem("cart");

    preloadedState = savedCart
        ? { cart: JSON.parse(savedCart) }
        : undefined;
}
catch {
    preloadedState = undefined;
}



export const store = configureStore({
    reducer : {
        cart : cartReducer
    },
    preloadedState
});

store.subscribe(() => {
    const cart = store.getState().cart;
    localStorage.setItem("cart", JSON.stringify(cart));
})

export type RootState = ReturnType <typeof store.getState>;

export type AppDispatch = typeof store.dispatch;