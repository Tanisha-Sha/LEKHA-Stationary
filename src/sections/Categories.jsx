import { Link } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";
import notebooksImg from "../assets/notebook.jpg";
import pensImg from "../assets/pens.jpg";
import artImg from "../assets/art_supplies.jpg";
import deskImg from "../assets/desk_accesories.jpg";
import studyImg from "../assets/study_essentials.jpg";


function Categories(){
    
  const categories = [
        { name:"Notebooks",
          image:notebooksImg
        },
         { name:"Pens",
          image:pensImg
        },
        { name:"Art Supplies",
          image:artImg
        },
        { name:"Desk Accesories",
          image:deskImg
        },
        { name:"Study Essentials",
          image:studyImg
        }
  ];
       return(
        <section>
            <h2>Categories</h2>
            <div className="categories-grid">
            {categories.map((category)=>(
                <Link key={category.name}
                to={`/shop?category=${category.name}`}>
                <CategoryCard key={category.name} 
                name={category.name}
                image={category.image}/></Link>
            ))}
            </div>
        </section>
    );
}

export default Categories;