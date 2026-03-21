function ProductCard(props){
    const isInWishlist = props.wishlist?.some(
    item => item.id === props.product.id);
    const isInCart = props.cart?.some(
  item => item.id === props.product.id
);
    return(
        <div className="product-card"> 
            <img src={props.image} alt={props.name} />
            <div className="product-info">
            <h3>{props.name}</h3>
            <div className={`wishlist-icon ${
            props.wishlist?.some(item=> item.id===props.product.id)?"active":""
        }`}
        onClick={() => {
  if (isInWishlist) {
    
    props.setWishlist(prev =>
      prev.filter(item => item.id !== props.product.id)
    );
  } else {
    
    props.setWishlist(prev => [...prev, props.product]);
  }
}}>{isInWishlist ? "♥" : "♡"}</div>
</div> 
           
           
            <p>₹{props.price}</p>
          <button
  onClick={() => {
    props.setCart(prev => {
      const exists = prev.find(item => item.id === props.product.id);

      if (exists) {
        return prev.map(item =>
          item.id === props.product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      } else {
        return [...prev, { ...props.product, quantity: 1 }];
      }
    });
  }}
>
  {isInCart ? "Added to Cart" : "Add to Cart"}
</button>
        </div>
    );
}

export default ProductCard;