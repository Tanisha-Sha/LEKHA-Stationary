import Hero from "../sections/Hero";
import Categories from "../sections/Categories";
import FeaturedProducts from "../sections/FeaturedProducts";
import WhyLekha from "../sections/WhyLekha";

function Home({wishlist,setWishlist}){
    return(
        <div>
            <Hero/>
            <Categories/>
            <FeaturedProducts  wishlist={wishlist}
            setWishlist={setWishlist}/>
            <WhyLekha/>
            
        </div>
    );
}
 export default Home;