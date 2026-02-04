// ------------------ RecipeJS App (IIFE) ------------------
const RecipeApp = (() => {
    console.log("RecipeApp initializing...");

    // ------------------ Recipe Data ------------------
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish.",
            category: "pasta",
            ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta", "Black pepper"],
            steps: [
                "Boil pasta",
                "Cook pancetta",
                {
                    text: "Prepare sauce",
                    substeps: ["Beat eggs with parmesan", "Mix with pancetta"]
                },
                "Combine pasta with sauce",
                "Serve hot"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Tender chicken in spiced sauce.",
            category: "curry",
            ingredients: ["Chicken", "Yogurt", "Garam masala", "Tomato puree", "Cream"],
            steps: [
                "Marinate chicken",
                "Cook chicken in oven",
                {
                    text: "Prepare sauce",
                    substeps: ["Sauté onions and garlic", "Add tomato puree", "Add cream and spices"]
                },

