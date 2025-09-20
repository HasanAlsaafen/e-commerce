import Button from "./Button";
import { AiFillProduct } from "react-icons/ai";

export default function Hero() {
  return (
    <main className="hero-section">
      <h2 className="hero-heading">Welcome to Our App</h2>
      <h3 className="hero-desc">A new view for e-commerce</h3>
      <Button>
        See our products <AiFillProduct />
      </Button>
    </main>
  );
}
