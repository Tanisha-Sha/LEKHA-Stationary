function Cart({ cart, setCart }) 
{

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity||1),
    0
   );

  return (
    <div className="cart">
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
       cart.map((item) => (
        <div key={item.id} className="cart-item">
            <div className="cart-left">
              <img src={item.image} alt={item.name} />
              <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                  <p>Total: ₹{item.price * (item.quantity|| 1)}</p>
              </div>
            </div>

            <div className="cart-right">
                <div className="quantity-controls">
                     <button
                     onClick={() => {
                     if ((item.quantity ||1)=== 1) {
                      setCart(prev =>
                        prev.filter(p => p.id !== item.id)
                      );
                    } else {
                      setCart(prev =>
                        prev.map(p =>
                          p.id === item.id
                            ? { ...p, quantity:( p.quantity ||1)- 1 }
                            : p ));}}}> -</button>

                <span>{item.quantity ||1}</span>

               
                <button
                  onClick={() =>
                    setCart(prev =>
                      prev.map(p =>
                        p.id === item.id
                          ? { ...p, quantity: p.quantity + 1 }
                          : p
                      )
                    )
                  }
                >
                  +
                </button>

              </div>

              
              <button
                className="remove-btn"
                onClick={() =>
                  setCart(prev =>
                    prev.filter(p => p.id !== item.id)
                  )
                }
              >
                Remove
              </button>

            </div>

          </div>
        ))
      )}

      <h2>Total: ₹{total}</h2>
    </div>
  );
}

export default Cart;