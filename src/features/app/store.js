import { configureStore } from "@reduxjs/toolkit";
import { recipesApi } from "../recipes/recipesApi";

export const store = configureStore({
    reducer: {
        [recipesApi.reducerPath]: recipesApi.reducer,
    },
    // cache מוסיף
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(recipesApi.middleware),
});