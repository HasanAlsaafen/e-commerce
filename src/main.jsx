import { StrictMode, useReducer } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { myCart, dispatchAction } from "./contexts/ProductContexts";

function reducer(cart, action) {
  switch (action.type) {
    case "push-item": {
      const existing = cart.find((item) => item.id === action.id);
      if (existing) return cart;
      return [...cart, { ...action.item, quantity: 1 }];
    }
    case "add-item": {
      return cart.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
    case "minus-item": {
      return cart
        .map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    }
    default:
      return cart;
  }
}

function Root() {
  const [cart, dispatch] = useReducer(reducer, []);

  return (
    <myCart.Provider value={cart}>
      <dispatchAction.Provider value={dispatch}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </dispatchAction.Provider>
    </myCart.Provider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
