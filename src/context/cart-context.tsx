import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import api from "@/lib/axios";

import type { CartItem } from "@/types/cart";
import type { Product } from "@/types/product";

interface CartState {
  items: CartItem[];
}

type Action =
  | { type: "HYDRATE"; payload: CartItem[] }
  | { type: "ADD"; payload: { product: Product; quantity: number } }
  | { type: "REMOVE"; payload: { productId: string } }
  | { type: "UPDATE"; payload: { productId: string; quantity: number } }
  | { type: "CLEAR" };

const reducer = (state: CartState, action: Action): CartState => {
  switch (action.type) {
    case "HYDRATE":
      return { items: action.payload };
    case "ADD": {
      const exists = state.items.find((item) => item.product._id === action.payload.product._id);
      if (exists) {
        return {
          items: state.items.map((item) =>
            item.product._id === action.payload.product._id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return {
        items: [...state.items, { product: action.payload.product, quantity: action.payload.quantity }],
      };
    }
    case "REMOVE":
      return { items: state.items.filter((item) => item.product._id !== action.payload.productId) };
    case "UPDATE":
      return {
        items: state.items.map((item) =>
          item.product._id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
};

interface CartContextValue extends CartState {
  cartCount: number;
  subtotal: number;
  applyCoupon: (code: string) => Promise<number>;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("angantic.cart");
    if (stored) {
      const parsed: CartItem[] = JSON.parse(stored);
      dispatch({ type: "HYDRATE", payload: parsed });
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("angantic.cart", JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    dispatch({ type: "ADD", payload: { product, quantity } });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    dispatch({ type: "REMOVE", payload: { productId } });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: "UPDATE", payload: { productId, quantity } });
  }, []);

  const clear = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const subtotal = useMemo(
    () => state.items.reduce((total, item) => total + item.product.price * item.quantity, 0),
    [state.items]
  );

  const applyCoupon = useCallback(
    async (code: string) => {
      const res = await api.post("/api/orders/coupon", { code, subtotal });
      return res.data.discountAmount;
    },
    [subtotal]
  );

  const cartCount = useMemo(
    () => state.items.reduce((total, item) => total + item.quantity, 0),
    [state.items]
  );

  const value = useMemo(
    () => ({
      ...state,
      cartCount,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      applyCoupon,
      clear,
    }),
    [state, cartCount, subtotal, addToCart, removeFromCart, updateQuantity, applyCoupon, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
