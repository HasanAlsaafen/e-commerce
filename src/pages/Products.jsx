import Card from "../components/Card";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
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

export default function Products() {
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
            />
          ))}
        </div>
      </main>
      <Footer></Footer>
    </>
  );
}
