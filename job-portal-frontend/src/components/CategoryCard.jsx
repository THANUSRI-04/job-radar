import React from "react";
import {Link} from "react-router-dom";
function CategoryCard({title,category}){
    
    return(
        <Link to={`/jobs/${category}`} className="category-link">
        <div className="category-card">
            <h2>{title}</h2>
            <p>Explore the latest job opportunites</p>
        </div>
        </Link>
    );
}

export default CategoryCard;