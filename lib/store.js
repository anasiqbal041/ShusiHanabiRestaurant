"use client";

import { createContext, useEffect, useReducer, useState } from "react";
import { ContactInfo } from "./data";

export const Store = createContext();

const loadCart = () => {
  try {
    const raw = localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveCart = (cart) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("cart", JSON.stringify(cart));
};

const emptyState = {
  UserInfo: null,
  Admin: null,
  ContactInfo,
  darkMode: false,
  cart: [],
};

function cartKey(item) {
  return `${item.categoryId || "x"}-${item.itemId || item.id || item.name}`;
}

function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return { ...state, ...action.payload };

    case "LawyerLogin":
      localStorage.setItem("UserInfo", JSON.stringify(action.payload));
      return { ...state, UserInfo: action.payload };

    case "LawyerLogout":
      localStorage.removeItem("UserInfo");
      localStorage.removeItem("Project");
      return { ...state, UserInfo: null, Project: null };

    case "ClearUserInfo":
      return { ...state, UserInfo: null };
    case "Admin":
      return { ...state, Admin: action.payload };
    case "UserLoggedIn":
      return { ...state, UserInfo: action.payload };
    case "update":
      return { UserInfo: action.payload };
    case "ResetUserInfo":
      return { ...state, UserInfo: null };
    case "ToggleDarkMode": {
      const newDarkMode = !state.darkMode;
      localStorage.setItem("darkMode", JSON.stringify(newDarkMode));
      return { ...state, darkMode: newDarkMode };
    }

    case "CART_ADD": {
      const incoming = action.payload;
      const key = cartKey(incoming);
      const existing = state.cart.find((i) => cartKey(i) === key);
      let cart;
      if (existing) {
        cart = state.cart.map((i) =>
          cartKey(i) === key
            ? { ...i, quantity: i.quantity + (incoming.quantity || 1) }
            : i
        );
      } else {
        cart = [
          ...state.cart,
          {
            ...incoming,
            quantity: incoming.quantity || 1,
            itemId: String(incoming.itemId || incoming.id || ""),
          },
        ];
      }
      saveCart(cart);
      return { ...state, cart };
    }

    case "CART_REMOVE": {
      const key = action.payload;
      const cart = state.cart.filter((i) => cartKey(i) !== key);
      saveCart(cart);
      return { ...state, cart };
    }

    case "CART_UPDATE_QTY": {
      const { key, quantity } = action.payload;
      const qty = Math.max(1, Number(quantity) || 1);
      const cart = state.cart.map((i) =>
        cartKey(i) === key ? { ...i, quantity: qty } : i
      );
      saveCart(cart);
      return { ...state, cart };
    }

    case "CART_CLEAR": {
      saveCart([]);
      return { ...state, cart: [] };
    }

    default:
      return state;
  }
}

export function cartItemKey(item) {
  return cartKey(item);
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, emptyState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let UserInfo = null;
    let Admin = null;
    let contact = ContactInfo;
    let darkMode = false;
    try {
      UserInfo = localStorage.getItem("UserInfo")
        ? JSON.parse(localStorage.getItem("UserInfo"))
        : null;
      Admin = localStorage.getItem("Admin")
        ? JSON.parse(localStorage.getItem("Admin"))
        : null;
      contact = localStorage.getItem("ContactInfo")
        ? JSON.parse(localStorage.getItem("ContactInfo"))
        : ContactInfo;
      darkMode = localStorage.getItem("darkMode")
        ? JSON.parse(localStorage.getItem("darkMode"))
        : false;
    } catch {
      /* ignore */
    }
    dispatch({
      type: "HYDRATE",
      payload: {
        UserInfo,
        Admin,
        ContactInfo: contact,
        darkMode,
        cart: loadCart(),
      },
    });
    setReady(true);
  }, []);

  const value = { state, dispatch, ready };
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
