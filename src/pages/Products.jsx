import Card from "../components/Card";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { dispatchAction, myCart } from "../contexts/ProductContexts";

import { useContext } from "react";

export default function Products({ data }) {
  const dispatch = useContext(dispatchAction);
  const cart = useContext(myCart);
  return (
    <>
      <Nav></Nav>
      <main className="products-section">
        <p className="prodcuts-upper-text">Products</p>
        <h2 className="prodcuts-heading">Our Products</h2>
        <p className="products-desc">
          Have a good setup for your minmalist home
        </p>
        <div className="products-filter">
          <ul>
            <li className="filter-active">All</li>
            <li>Living room</li>
            <li>office</li>
          </ul>
        </div>
        <div className="cards-section">
          {data.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              desc={item.desc}
              price={item.price}
              add={true}
              onClick={() =>
                dispatch({
                  type: "push-item",
                  id: item.id,
                  quantity: 0,
                })
              }
            />
          ))}
        </div>
      </main>

      <Footer></Footer>
    </>
  );
}
