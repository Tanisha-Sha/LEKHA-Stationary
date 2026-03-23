import Hero from "../sections/Hero";
import Categories from "../sections/Categories";
import FeaturedProducts from "../sections/FeaturedProducts";
import WhyLekha from "../sections/WhyLekha";

function Home({wishlist,setWishlist,cart,setCart}){
    return(
        <div>
            <Hero/>
            <Categories/>
            <FeaturedProducts  wishlist={wishlist}
            setWishlist={setWishlist}
            cart={cart}
            setCart={setCart}/>
            <WhyLekha/>
            
        </div>
    );
}
 export default Home;