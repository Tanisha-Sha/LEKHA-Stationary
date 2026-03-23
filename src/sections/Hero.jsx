import heroImg from "../assets/hero.jpg";
import { useNavigate } from "react-router-dom";

function Hero(){
    const navigate=useNavigate();
    return(
        <section className="hero"  style={{ backgroundImage: `url(${heroImg})` }}>
            <h1>Write Your Ideas Beautifully</h1>
            <p>Premium stationery for thinkers, students, and creators.</p>
            <button onClick={()=>navigate("/shop")}>Shop Now</button>
        </section>
    );
}

export default Hero;