import "./App.css";
import Main from "./pages/Main";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import { Routes, Route } from "react-router";
import { myCart, dispatchAction } from "./contexts/ProductContexts";
import { useReducer } from "react";

const data = [
  {
    id: 1,
    title: "Wireless Headphones",
    desc: "High-quality wireless headphones with noise cancellation.",
    price: "59$",
    cat: 1,
  },
  {
    id: 2,
    title: "Smart Watch",
    desc: "Track your health and fitness with this modern smartwatch.",
    price: "120$",
    cat: 2,
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    desc: "Portable speaker with deep bass and 12h battery life.",
    price: "35$",
    cat: 1,
  },
  {
    id: 4,
    title: "Gaming Mouse",
    desc: "Ergonomic design with customizable RGB lighting.",
    price: "25$",
    cat: 1,
  },
  {
    id: 5,
    title: "Mechanical Keyboard",
    desc: "RGB backlit keyboard with blue switches for gamers.",
    price: "70$",
    cat: 2,
  },
];

function reducer(cart, action) {
  switch (action.type) {
    case "push-item": {
      const existing = cart.find((item) => item.id === action.id);
      if (existing) {
        return cart;
      }
      console.log(cart);
      const added = data.find((item) => item.id === action.id);
      return [...cart, { ...added, quantity: 1 }];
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

    case "add-item": {
      return cart.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
    case "remove-item": {
      return cart.filter((item) => item.id !== action.id);
    }
    case "remove-all": {
      return [];
    }

    default:
      return cart;
  }
}

export default function App() {
  const [yourCart, dispatch] = useReducer(reducer, []);

  return (
    <myCart.Provider value={yourCart}>
      <dispatchAction.Provider value={dispatch}>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/products" element={<Products data={data} />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </dispatchAction.Provider>
    </myCart.Provider>
  );
}
