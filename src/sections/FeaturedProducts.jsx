import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";


function FeaturedProducts({cart,setCart,wishlist,setWishlist}){
    return(
        <section className="featured-products">
            <h2>Featured Products</h2>
            <div className="products-grid">
                {products.length===0?( <p>No products available</p>):(
                 products.slice(0,4).map((product)=>(
                <ProductCard key={product.id}
                 name={product.name} 
                 price={product.price}
                 image={product.image}
                 product={product}
                 cart={cart}
                 setCart={setCart}
                 wishlist={wishlist}
                 setWishlist={setWishlist}
                 />)
            ))}
            </div>
             <div className="view-all-container">
               <Link to="/shop">
                 <button className="view-all-btn">View All</button>
              </Link>
            </div>
        </section>
    );
}

export default FeaturedProducts;