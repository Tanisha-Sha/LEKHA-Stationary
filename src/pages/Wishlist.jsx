function Wishlist({ wishlist, setWishlist,cart,setCart }) {
  return (
    <section>
      <h2>My Wishlist</h2>
       {wishlist.length === 0 ? (
        <p>Your wishlist is empty ❤️</p>
      ) : (
        <div className="products-grid">
          {wishlist.map((product) => {
            const isInWishlist = wishlist.some(
              item => item.id === product.id
            );

            return (
              <div key={product.id} className="product-card">
                  <img src={product.image} alt={product.name} />
                  <div className="product-info">
                  <h3>{product.name}</h3>
                <div
                  className={`wishlist-icon ${isInWishlist ? "active" : ""}`}
                  onClick={() =>
                    setWishlist(prev =>
                      prev.filter(item => item.id !== product.id)
                    )
                  }
                >
                 {isInWishlist ? "♥" : "♡"}
                </div>

              </div>
                <p>₹{product.price}</p>
                 <button
                onClick={() => {
                  setCart(prev => [...prev, product]);
                  setWishlist(prev =>
                    prev.filter(item => item.id !== product.id)
                  );
                }}
              >
                Move to Cart
              </button>

              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Wishlist;