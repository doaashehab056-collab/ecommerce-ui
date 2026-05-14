import { useContext } from "react";
import { CartContext } from "../context/CartContext";

type Props = {
  name: string;
  price: number;
  image: string;
};

export default function ProductCard({ name, price, image }: Props) {
  const cartContext = useContext(CartContext);

  return (
    <div className="card" style={{ width: "200px", margin: "10px" }}>
      <img src={image} className="card-img-top" />
      <div className="card-body">
        <h5>{name}</h5>
        <p>{price} EGP</p>

        <button
          className="btn btn-primary"
          onClick={() =>
            cartContext?.addToCart({ id: Date.now(), name, price, image })
          }
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}