import heroImg from "../assets/hero.jpg"
function Hero(){
    return(
        <section className="hero"  style={{ backgroundImage: `url(${heroImg})` }}>
            <h1>Write Your Ideas Beautifully</h1>
            <p>Premium stationery for thinkers, students, and creators.</p>
            <button>Shop Now</button>
        </section>
    );
}

export default Hero;