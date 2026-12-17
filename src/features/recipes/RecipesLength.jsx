import { useGetAllRecipesQuery } from './recipesApi'

export default function RecipesLength() {
    const { data,
        isLoading, // טעינה ראשונית, אין מידע
        isFetching, // רענון מידע, מידע ישן
        error } = useGetAllRecipesQuery();

    if (error) {
        return <p>{error}</p>
    }

    if (isLoading) {
        return '....';
    }
    return (
        <div>Recipes Length: {data.recipes.length}</div>
    )
}
