import Button from "../components/Button";
import { FaCartPlus } from "react-icons/fa6";
import { myCart } from "../contexts/ProductContexts";
import { useContext } from "react";
import { useState } from "react";
export default function Card({
  title,
  desc,
  price,
  add,
  quantity,
  onClick,
  onAdd,
  onMinus,
  onRemove,
  id,
}) {
  const cart = useContext(myCart);
  const [disable, setDisable] = useState("");
  return (
    <>
      <article className="product-card">
        <img className="product-img" src="https://picsum.photos/200" alt="" />{" "}
        <h3 className="product-title">{title}</h3>
        <p className="product-desc">{desc}</p>
        <div className="card-divider"></div>
        {price ? <p className="price">Price: {price}</p> : ""}
        <div className="card-footer">
          {add === false ? (
            <div className="plus-minus-item">
              <button className="minus" onClick={onMinus}>
                -
              </button>
              <span> {quantity}</span>
              <button className="plus" onClick={onAdd}>
                +
              </button>
            </div>
          ) : (
            <div></div>
          )}
          <Button
            className={
              add
                ? `add-to-cart-btn ${disable}`
                : `remove-from-cart-btn ${disable}`
            }
            onClick={
              add
                ? () => {
                    onClick();
                    setDisable("disabled-btn");
                  }
                : onRemove
            }
          >
            {" "}
            {add ? "Add to Cart" : "Remove from cart"} {add && <FaCartPlus />}
          </Button>
        </div>
      </article>
    </>
  );
}
