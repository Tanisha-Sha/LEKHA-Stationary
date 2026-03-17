import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Shop({cart,setCart}){
    return(
        <section >
            <h2>Shop</h2>
            <div className="products-grid">
                {products.map((product)=>(
                    <ProductCard key={product.id} 
                    name={product.name}
                    price={product.price}
                    image={product.image}
                    onAddToCart={()=>setCart(prevCart=>[...prevCart,product])}
                    />
                ))}
            </div>
        </section>
    );
}

export default Shop;