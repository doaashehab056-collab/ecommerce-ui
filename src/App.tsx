import { products } from "./data/products";

function App() {
  return (
    <div>
      {products?.length ? (
        products.map((p) => (
          <div key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <img src={p.image} width="100" />
          </div>
        ))
      ) : (
        <p>No products found</p>
      )}
    </div>
  );
}

export default App;