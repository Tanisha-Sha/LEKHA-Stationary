import CategoryCard from "../components/CategoryCard";

function Categories(){
    
  const categories = [
         "Notebooks",
         "Pens",
         "Art Supplies",
         "Desk Accessories",
         "Study Essentials"
  ];
       return(
        <section>
            <h2>Categories</h2>
            <div className="categories-grid">
            {categories.map((category)=>(
                <CategoryCard key={category} name={category}/>
            ))}
            </div>
        </section>
    );
}

export default Categories;