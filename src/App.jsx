import "./App.css";
import Main from "./pages/Main";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import { Routes, Route } from "react-router";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}
