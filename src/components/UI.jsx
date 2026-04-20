import { useState } from "react";
import { useCart } from "../store";

export default function UI({ product, close }) {
  const { cart, addToCart } = useCart();
  const [active, setActive] = useState(0);

  return (
    <>
      <div style={styles.cart}>🛒 {cart.length}</div>

      {product && (
        <>
          <div style={styles.blur}></div>

          <div style={styles.popup}>
            <div style={styles.card}>
              
              {/* IMAGE */}
              <div>
                <img src={product.images[active]} style={styles.mainImg} />

                <div style={styles.row}>
                  {product.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      style={{
                        ...styles.thumb,
                        border: active === i ? "2px solid white" : "none",
                      }}
                      onClick={() => setActive(i)}
                    />
                  ))}
                </div>
              </div>

              {/* DETAILS */}
              <div>
                <h1>{product.name}</h1>
                <h2>{product.price}</h2>

                <button
                  style={styles.btn}
                  onClick={() => {
                    addToCart(product);
                    close();
                  }}
                >
                  Add to Cart
                </button>

                <button onClick={close}>Close</button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

const styles = {
  cart: { position: "absolute", top: 20, right: 20, color: "white" },
  blur: { position: "absolute", width: "100%", height: "100%", backdropFilter: "blur(10px)" },
  popup: { position: "absolute", width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" },
  card: { display: "flex", gap: "30px", background: "rgba(255,255,255,0.1)", padding: "30px", borderRadius: "20px", color: "white" },
  mainImg: { width: "300px" },
  row: { display: "flex", gap: "10px", marginTop: "10px" },
  thumb: { width: "60px", cursor: "pointer" },
  btn: { padding: "10px", marginTop: "20px" },
};