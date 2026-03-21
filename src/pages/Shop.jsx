import { useLocation } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Shop({cart,setCart,wishlist,setWishlist}){
    const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedCategory = queryParams.get("category");

   const filteredProducts = selectedCategory
    ? products.filter(
        product => product.category?.toLowerCase() === selectedCategory?.toLowerCase()
      )
    : products;
    return(
         <section>
      
      <h2>{selectedCategory ? selectedCategory : "Shop"}</h2>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              wishlist={wishlist}
              setWishlist={setWishlist}
              cart={cart}
              setCart={setCart}
              product={product}
            />
          ))
        )}
      </div>
    </section>
    );
}

export default Shop;