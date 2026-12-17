import RecipesLength from './RecipesLength'
import { useGetAllRecipesQuery } from './recipesApi';

export default function RecipesList() {
    const { data, isLoading, error } = useGetAllRecipesQuery();

    if (error) {
        return <p>error</p>
    }

    if (isLoading) {
        return '....';
    }

    return (
        <div>
            RecipesList
            <ul>
                {data.map(recipe => (
                    <li key={recipe.id}>{recipe.name}</li>
                ))}
            </ul>
            <RecipesLength />
        </div>
    )
}
