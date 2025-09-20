import Button from "../components/Button";
import { FaCartPlus } from "react-icons/fa6";

export default function Card({ title, desc, price, add, count }) {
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
              <button className="minus">-</button>
              <span>
                {count && count} {count}
              </span>
              <button className="plus">+</button>
            </div>
          ) : (
            <div></div>
          )}
          <Button className={add ? "add-to-cart-btn" : "remove-from-cart-btn"}>
            {" "}
            {add ? "Add to Cart" : "Remove from cart"} {add && <FaCartPlus />}
          </Button>
        </div>
      </article>
    </>
  );
}
