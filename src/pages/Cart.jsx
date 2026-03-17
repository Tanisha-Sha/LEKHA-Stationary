function Cart({cart,setCart}){
    return(
        <div className="cart">
            <h1>Your Cart</h1>
            {cart.length===0?(
                <p>Your cart is empty.</p>
            ):(
                
                cart.map((item,index)=>(
                    <div key={index} className="cart-item">

                        <div className="cart-item-info">
                          <h3>{item.name}</h3>
                          <p>₹{item.price}</p>
                        </div>
                        <button onClick={()=>{
                            const updatedCart=cart.filter((_,i)=>i !== index);
                            setCart(updatedCart);
                        }}>Remove</button>
                    </div>
                ))
            )
            }
            <h2>
                Total:₹{cart.reduce((total,item)=> total+item.price,0)}
            </h2>
           
        </div>
    );
}

export default Cart;