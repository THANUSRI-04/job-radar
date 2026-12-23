import React from 'react';
import { useState } from 'react';
import CategoryCard from './CategoryCard';
import '../styles/CategorySection.css';

function CategorySection(){

    return(
        <section className='category-section'>
            <h1>Explore Job Opportunities</h1>

            <div className='category-container'>
                <CategoryCard 
                    title="Big 4" 
                    category="big4"
                ></CategoryCard>
                <CategoryCard 
                    title="Product Based" 
                    category="product-based"
                ></CategoryCard>
                <CategoryCard 
                    title="Service Based" 
                    category="service-based"
                ></CategoryCard>
            </div>
        </section>
    );
}

export default CategorySection;