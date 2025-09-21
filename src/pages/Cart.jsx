import Nav from "../components/Nav";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Button from "../components/Button";
import { myCart, dispatchAction } from "../contexts/ProductContexts";
import { useContext, useState } from "react";
export default function Cart() {
  const yourCart = useContext(myCart);
  const dispatch = useContext(dispatchAction);
  const [total, setTotal] = useState(0);
  const [clicked, setClicked] = useState(false);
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
      <Button
        className={"payment-btn"}
        onClick={() => {
          yourCart.forEach((e) => {
            setTotal((t) => t + parseFloat(e.price) * e.quantity);
            setClicked(true);
          });
        }}
      >
        {" "}
        continue to payment
      </Button>
      {clicked && (
        <div className="dialog">
          <h3>You items</h3>
          {yourCart.map((item) => {
            return (
              <li key={item.id}>
                {item.title}: {item.price} * {item.quantity} ={" "}
                {parseInt(item.price) * item.quantity}
              </li>
            );
          })}
          <div className="dialog-form">
            <form action="">
              <h3>Enter your info</h3>
              <input type="text" placeholder="Enter your name" />
              <input type="email" placeholder="Enter your email" />
            </form>
          </div>
          <h3>total {total}</h3>

          <div className="dialog-buttons">
            <button
              className="btn"
              onClick={() => {
                alert("Thank you!");
                dispatch({
                  type: "remove-all",
                });
                setClicked(false);
              }}
            >
              Continue
            </button>
            <button
              className="remove-from-cart-btn btn"
              onClick={() => {
                setClicked(false);
              }}
            >
              discard
            </button>
          </div>
        </div>
      )}
      <Footer></Footer>
    </>
  );
}
