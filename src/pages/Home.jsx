import Hero from "../sections/Hero";
import Categories from "../sections/Categories";
import FeaturedProducts from "../sections/FeaturedProducts";
import WhyLekha from "../sections/WhyLekha";

function Home(){
    return(
        <div>
            <Hero/>
            <Categories/>
            <FeaturedProducts/>
            <WhyLekha/>
            
        </div>
    );
}
 export default Home;