import Nav from "../components/Nav";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Button from "../components/Button";
export default function Cart() {
  return (
    <>
      {" "}
      <Nav></Nav>
      <section className="your-cart">
        <h2 className="cart-title">Your Cart</h2>
        <div className="cards-section">
          <Card add={false} price={"15$"}></Card>
        </div>
      </section>
      <Button className={"payment-btn"}> continue to payment</Button>
      <Footer></Footer>
    </>
  );
}
