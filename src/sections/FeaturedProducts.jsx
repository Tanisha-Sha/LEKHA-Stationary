import products from "../data/products";
import ProductCard from "../components/ProductCard";

function FeaturedProducts(){
    return(
        <section className="featured-products">
            <h2>Featured Products</h2>
            <div className="products-grid">
                {products.length===0?( <p>No products available</p>):(
                 products.map((product)=>(
                <ProductCard key={product.id}
                 name={product.name} 
                 price={product.price}
                 image={product.image}
                 />)
            ))}
            </div>
        </section>
    );
}

export default FeaturedProducts;