import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type Product } from "../../types/product";





interface CartItem {
    product: Product;
    quantity: number;
}

interface CartState {
    items: CartItem[];
}

const initialState : CartState = {
    items : []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Product>) => {
            
            const existingItem = state.items.find(
                (item) => item.product.id === action.payload.id
            )
            if(existingItem){
                existingItem.quantity += 1;
            }
            else{
                state.items.push({
                    product : action.payload,
                    quantity : 1
                })
            }
        },

        removeFromCart: (state, action: PayloadAction<string>) => {
            
            state.items = state.items.filter(
                (item) => item.product.id !== action.payload
            )
        },

        updateQuantity: (
            state,
            action: PayloadAction<{ id: string; quantity: number }>
        ) => {
           
            const item = state.items.find(
                (item) => item.product.id === action.payload.id
            );

            if(item){
                if(action.payload.quantity <= 0){
                    state.items = state.items.filter(
                        (item) => item.product.id !== action.payload.id
                    )
                }
                else{
                    item.quantity = action.payload.quantity;
                }
            }
        },

        clearCart : (state) => {
            state.items = [];
        },
        setCart: (state, action: PayloadAction<CartState>) => {
            state.items = action.payload.items;
        },
    }
});


export const { addToCart, removeFromCart, updateQuantity, clearCart, setCart } = cartSlice.actions;

export default cartSlice.reducer;