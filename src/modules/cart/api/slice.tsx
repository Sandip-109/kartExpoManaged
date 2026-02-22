import { RootState } from "@/store/store";
import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/types/models";

export type CartItem = {
    _id: string;
    name: string;
    price: number;
    quantity: number;
    totalPrice: number;
    image_uri: string;
    ar_uri?: string;
};

type CartState = {
    items: CartItem[];
};

const initialState: CartState = {
    items: [],
};

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        clearCart: (state) => {
            state.items = [];
        },
        addItem: (state, action: PayloadAction<Product>) => {
            const newItem = action.payload;
            const existingItem = state.items.find(
                (item) => item._id === newItem._id,
            );
            if (existingItem) {
                existingItem.quantity++;
                existingItem.totalPrice += newItem.price;
            } else {
                state.items.push({
                    _id: newItem._id,
                    name: newItem.name,
                    price: newItem.price,
                    image_uri: newItem.image_uri,
                    ar_uri: newItem.ar_uri,
                    quantity: 1,
                    totalPrice: newItem.price,
                });
            }
        },
        removeItem: (state, action: PayloadAction<Product>) => {
            const newItem = action.payload;
            const existingItem = state.items.find(
                (item) => item._id === newItem?._id,
            );
            if (existingItem) {
                if (existingItem.quantity > 1) {
                    existingItem.quantity--;
                    existingItem.totalPrice -= existingItem.price;
                } else {
                    state.items = state.items.filter(
                        (item) => item._id !== newItem._id,
                    );
                }
            }
        },
    },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectItemCountById = (id: string) => (state: RootState) => {
    const item = state.cart.items.find((item) => item._id === id);
    return item ? item.quantity : 0;
};

export const selectTotalItemsInCart = createSelector(
    selectCartItems,
    (items) => {
        return items.reduce((total, item) => total + item.quantity, 0);
    },
);

export const selectTotalCartPrice = createSelector(selectCartItems, (items) => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
});

export default cartSlice.reducer;
