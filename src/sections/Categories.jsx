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
            {categories.map((category)=>(
                <CategoryCard name={category}/>
            ))}
        </section>
    );
}

export default Categories;