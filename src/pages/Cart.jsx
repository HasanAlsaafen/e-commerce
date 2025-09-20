import Nav from "../components/Nav";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Button from "../components/Button";
import { myCart, dispatchAction } from "../contexts/ProductContexts";
import { useContext } from "react";
export default function Cart() {
  const yourCart = useContext(myCart);
  const dispatch = useContext(dispatchAction);
  return (
    <>
      {" "}
      <Nav></Nav>
      <section className="your-cart">
        <h2 className="cart-title">Your Cart</h2>
        <div className="cards-section">
          {yourCart.length > 0
            ? yourCart.map((item) => {
                return (
                  <Card
                    quantity={item.quantity}
                    add={false}
                    id={item.id}
                    price={item.price}
                    title={item.title}
                    onAdd={() => {
                      dispatch({
                        type: "add-item",
                        id: item.id,
                      });
                    }}
                    onMinus={() => {
                      dispatch({
                        type: "minus-item",
                        id: item.id,
                      });
                    }}
                    onRemove={() =>
                      dispatch({
                        type: "remove-item",
                        id: item.id,
                      })
                    }
                  ></Card>
                );
              })
            : ""}
        </div>
      </section>
      <Button className={"payment-btn"}> continue to payment</Button>
      <Footer></Footer>
    </>
  );
}
