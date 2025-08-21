'use client';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes } from '@/store/RecipesSlice';
import Image from "next/image";

function RecipesComponent() {
    const dispatch = useDispatch();
    const { items, loading, error } = useSelector(state => state.categories);

    useEffect(() => {
        dispatch(fetchRecipes());
    }, [dispatch]);

    console.log('Recipe IDs:', items.map(item => item.id));

    console.log('Recipes items:', items);

    if (loading) return <p>Loading recipes...</p>;
    if (error) return <p>Error loading recipes: {error}</p>;
    if (!items.length) return <p>No recipes found.</p>;

    return (
        <section>
            <h1>Recipes</h1>
            <ul>
                {items.map(recipe => (
                    <li key={recipe.id}>
                        <h3>{recipe.name}</h3>
                        <img
                            src={recipe.image}
                            alt={recipe.name}
                            width={200}
                            height={200}
                            style={{ borderRadius: "8px" }}
                        />
                    </li>

                ))}
            </ul>
        </section>
    );
}

export default RecipesComponent;
