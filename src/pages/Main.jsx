import Hero from "../components/Hero";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useContext } from "react";
import { myCart } from "../contexts/ProductContexts";
export default function Main() {
  const cart = useContext(myCart);
  console.log(cart.length);
  return (
    <>
      <Nav></Nav>
      <Hero></Hero>
      <Footer></Footer>
      {cart.map((item) => (
        <li>{item.title}</li>
      ))}
    </>
  );
}
