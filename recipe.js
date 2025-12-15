 
        // Recipe Data
        const recipes = [
            {
                id: 1,
                title: "Classic Margherita Pizza",
                category: "lunch",
                image: "Margherita-Pizza.jpg",
                description: "A traditional Neapolitan pizza topped with tomato sauce, fresh mozzarella, basil leaves, and a drizzle of olive oil.",
                ingredients: [
                    "2 ½ cups all-purpose flour",
                    "1 teaspoon active dry yeast",
                    "1 teaspoon sugar",
                    "1 teaspoon salt",
                    "1 cup warm water",
                    "2 tablespoons olive oil",
                    "1 cup crushed tomatoes",
                    "8 oz fresh mozzarella, sliced",
                    "Fresh basil leaves",
                    "2 cloves garlic, minced",
                    "Salt and pepper to taste"
                ],
                steps: [
                    "Prepare the dough by combining flour, yeast, sugar, and salt. Add warm water and olive oil, then knead until smooth.",
                    "Let the dough rise in a warm place for 1 hour until doubled in size.",
                    "Make the sauce by simmering crushed tomatoes with garlic, olive oil, and herbs for 15-20 minutes.",
                    "Roll out the dough, spread sauce evenly, and top with mozzarella slices and basil leaves.",
                    "Bake in a preheated oven at 475°F (245°C) for 10-12 minutes until crust is golden."
                ]
            },
            {
                id: 2,
                title: "Avocado Toast with Eggs",
                category: "breakfast",
                image: "egg.jpg",
                description: "A healthy and delicious breakfast with mashed avocado on toasted bread, topped with poached eggs.",
                ingredients: [
                    "2 slices whole grain bread",
                    "1 ripe avocado",
                    "2 eggs",
                    "1 tablespoon lemon juice",
                    "Salt and pepper to taste",
                    "Red pepper flakes (optional)",
                    "Fresh cilantro for garnish"
                ],
                steps: [
                    "Toast the bread until golden and crispy.",
                    "Mash the avocado with lemon juice, salt, and pepper in a bowl.",
                    "Poach the eggs in simmering water for 3-4 minutes until whites are set.",
                    "Spread mashed avocado on toast and top with poached egg.",
                    "Season with salt, pepper, and red pepper flakes. Garnish with cilantro."
                ]
            },
            {
                id: 3,
                title: "Chocolate Chip Cookies",
                category: "dessert",
                image: "cookies.jpg",
                description: "Soft and chewy chocolate chip cookies with crispy edges and melty chocolate chunks.",
                ingredients: [
                    "2 ¼ cups all-purpose flour",
                    "1 teaspoon baking soda",
                    "1 teaspoon salt",
                    "1 cup unsalted butter, softened",
                    "¾ cup granulated sugar",
                    "¾ cup brown sugar",
                    "2 large eggs",
                    "2 teaspoons vanilla extract",
                    "2 cups chocolate chips",
                    "1 cup chopped nuts (optional)"
                ],
                steps: [
                    "Preheat oven to 375°F (190°C). Line baking sheets with parchment paper.",
                    "In a medium bowl, whisk together flour, baking soda, and salt.",
                    "In a large bowl, cream together butter and sugars until light and fluffy.",
                    "Beat in eggs one at a time, then stir in vanilla.",
                    "Gradually blend in flour mixture, then stir in chocolate chips and nuts.",
                    "Drop rounded tablespoons of dough onto prepared baking sheets.",
                    "Bake for 9-11 minutes until edges are golden brown."
                ]
            },
            {
                id: 4,
                title: "Vegetable Stir Fry",
                category: "vegetarian",
                image: "vegetable.webp",
                description: "A colorful mix of fresh vegetables stir-fried in a savory sauce, served over rice or noodles.",
                ingredients: [
                    "2 tablespoons vegetable oil",
                    "1 onion, sliced",
                    "2 carrots, julienned",
                    "1 bell pepper, sliced",
                    "2 cups broccoli florets",
                    "1 cup snap peas",
                    "3 cloves garlic, minced",
                    "1 tablespoon ginger, grated",
                    "3 tablespoons soy sauce",
                    "1 tablespoon honey",
                    "1 tablespoon rice vinegar",
                    "1 teaspoon sesame oil",
                    "Green onions for garnish"
                ],
                steps: [
                    "Heat oil in a large wok or skillet over high heat.",
                    "Add onions and carrots, stir-fry for 2-3 minutes.",
                    "Add bell pepper, broccoli, and snap peas, cook for another 3-4 minutes.",
                    "Add garlic and ginger, stir-fry for 30 seconds until fragrant.",
                    "In a small bowl, whisk together soy sauce, honey, rice vinegar, and sesame oil.",
                    "Pour sauce over vegetables and toss to coat evenly.",
                    "Cook for 1-2 minutes until sauce thickens slightly.",
                    "Garnish with green onions and serve over rice or noodles."
                ]
            },
           {
    id: 5, 
    title: "Aloo Matar",
    category: "dinner",
    image: "alooMatar.jpg",
    description: "A classic North Indian comfort food, Aloo Matar is a simple, vegan, and wholesome curry made with potatoes (aloo) and green peas (matar). It is gently spiced with everyday Indian spices and simmered in a smooth, flavorful onion-tomato gravy. This versatile dish is a staple in many households, perfect for a comforting weeknight meal and pairs beautifully with roti, naan, or steamed rice.",
    ingredients: [
        "For the Masala Paste:",
        "½ cup chopped onions (about 1 medium)",
        "1 cup chopped tomatoes (about 2 medium)",
        "1 teaspoon chopped ginger",
        "1 teaspoon chopped garlic",
        "For the Curry:",
        "2 tablespoons oil or ghee",
        "½ teaspoon cumin seeds",
        "2 large potatoes, peeled and cubed (about 250g)",
        "1 cup green peas (fresh or frozen)",
        "½ teaspoon turmeric powder",
        "½ - 1 teaspoon Kashmiri red chili powder (adjust to taste)",
        "1 teaspoon coriander powder",
        "1 - 1.5 cups water",
        "Salt to taste",
        "For Finishing:",
        "½ teaspoon garam masala",
        "1 teaspoon kasuri methi (dried fenugreek leaves, crushed)",
        "2 tablespoons fresh coriander leaves, chopped"
    ],
    steps: [
        "Make the Masala Paste: In a grinder, blend the chopped onions, tomatoes, ginger, and garlic into a very smooth paste without adding water. Set aside.",
        "Cook the Spices: Heat oil or ghee in a pan or pot. Add cumin seeds and let them crackle. Pour in the blended masala paste carefully (it may splutter). Sauté the paste on medium-low heat, stirring often, until it thickens and the oil starts to separate from the sides.",
        "Add Dry Spices: Add turmeric powder, red chili powder, and coriander powder to the cooked paste. Stir and cook for another minute to release the spices' flavors.",
        "Add Vegetables and Water: Add the cubed potatoes and green peas to the pan. Stir to coat them well with the masala. Add 1 to 1.5 cups of water and season with salt. Stir to combine.",
        "Simmer Until Cooked: Cover the pan and cook on medium-low heat for about 15-20 minutes, or until the potatoes are completely tender. Stir occasionally. You can mash a few potato pieces to thicken the gravy if you like.",
        "Finish and Garnish: Once the potatoes are cooked, stir in garam masala, kasuri methi, and fresh coriander leaves. Taste and adjust seasoning. Serve hot."
    ]
},
            {
                id: 6,
                title: "Dark Chocolate Cake",
                category: "breakfast",
                image: "dark_chocolatecake.webp",
                description: ". Featuring rich, moist layers made with premium cocoa powder and dark chocolate, this cake delivers an intense chocolate flavor that's perfectly balanced with just the right amount of sweetness. Topped with a silky dark chocolate ganache frosting.",
                ingredients: [
                   " 1¾ cups all-purpose flour",
                   "¾ cup unsweetened dark cocoa powder",
                    "2 cups granulated sugar",
                  " 1½ teaspoons baking powder",
                   "1½ teaspoons baking soda",
                  " 1 teaspoon salt",
                   "2 large eggs, room temperature",
                  "1 cup whole milk",
                   "½ cup vegetable oil",
                  "2 teaspoons pure vanilla extract",
                   "1 cup boiling water",
                  " 8 ounces high-quality dark chocolate (70% cocoa)",
                  " 1 cup unsalted butter, softened",
                  " 3½ cups powdered sugar, sifted",
                 " ½ cup heavy cream",
               " 1 teaspoon espresso powder (optional, enhances chocolate flavor)",
                "Fresh berries for garnish (optional)",
               "Edible gold flakes for decoration (optional)"
                ],
                steps: [
                    "Preheat oven to 350°F (175°C). Grease and flour two 9-inch round cake pans, then line with parchment paper.",
            "In a large bowl, sift together flour, cocoa powder, sugar, baking powder, baking soda, and salt. Whisk until well combined.",
            "In a separate bowl, beat eggs with an electric mixer until frothy. Add milk, vegetable oil, and vanilla extract. Mix until smooth.",
            "Gradually add wet ingredients to dry ingredients, mixing on medium speed for 2 minutes. Carefully stir in boiling water until batter is smooth.",
            "Divide batter evenly between prepared pans. Bake for 30-35 minutes, or until a toothpick inserted in the center comes out clean.",
            "Cool cakes in pans for 10 minutes, then transfer to wire racks to cool completely.",
            "Chop dark chocolate into small pieces. Heat heavy cream until steaming, then pour over chocolate. Let sit for 5 minutes, then whisk until smooth.",
            "Beat softened butter until creamy. Gradually add powdered sugar, then beat in cooled ganache until light and fluffy.",
            "Place one cake layer on a serving plate. Spread with frosting. Top with second layer. Frost top and sides with remaining frosting.",
            "Garnish with fresh berries or edible gold flakes if desired. Let cake set for at least 1 hour before serving."
                ]
            }
,



            {
    id: 7, 
    title: "Motichoor Ladoo",
    category: "dessert",
    image: "ladoo.jpg",
    description: "A classic and beloved North Indian sweet . These are delicate, melt-in-the-mouth round balls made from tiny, pearl-like droplets of gram flour batter (boondi) that are fried, soaked in fragrant sugar syrup, and shaped. Traditionally prepared for festivals like Diwali and special celebrations.",
    ingredients: [
        "1 cup besan (gram flour)",
        "1 cup granulated sugar",
        "½ cup + 6 tablespoons water (for batter)",
        "½ cup water (for sugar syrup)",
        "Ghee or oil, for deep frying (about 2 cups)",
        "1.5 teaspoons  rose water",
        "¼ teaspoon cardamom powder",
        "1 teaspoon lemon juice",
        "Orange or saffron food color",
        "2 tablespoons melon seeds (magaz)",
        "2 tablespoons chopped nuts (cashews, pistachios)"
    ],
    steps: [
        "Prepare a thin, flowing batter: In a bowl, mix besan with a little ghee and food color (if using). Gradually add water (about ½ cup initially) to form a lump-free, thick paste. Let it rest for 15 minutes, then add remaining water to achieve a thin, flowing consistency[citation:1].",
        "Make the sugar syrup: In a pan, combine sugar and water. Heat until the sugar dissolves and the syrup comes to a boil. Add cardamom powder and kewra/rose water. Cook until it reaches a one-thread consistency (a single string forms between your fingers), then turn off the heat[citation:2][citation:6]. Keep it warm.",
        "Fry the tiny boondi: Heat ghee/oil in a kadai. Hold a perforated ladle (jhara) with very small holes 3-4 inches above the oil. Pour the batter over the ladle and tap it so tiny droplets fall into the hot oil. Fry for only 30-40 seconds; they should remain soft and not change color. Drain and repeat[citation:1][citation:4].",
        "Combine boondi and syrup: Immediately add the fried boondi to the warm sugar syrup. Mix well so all boondi are coated. Cook on the lowest heat for 2-3 minutes, stirring, until the syrup reduces slightly[citation:1].",
        "Shape the ladoos: Let the mixture cool completely. If the boondi are large, you can pulse the mixture a few times in a blender to break them down[citation:2][citation:6]. Add melon seeds or nuts. Grease your palms with ghee, take portions of the mixture, and roll into round ladoos[citation:1][citation:2]."
    ]
}
,
{
    id: 8,
    title: "Chole Bhature",
    category: "lunch",
    image: "chole_bhatura.avif",
    description: "A classic and beloved North Indian dish, Chole Bhature is a hearty, flavor-packed meal that's perfect for a special lunch. It consists of spicy, tangy chickpea curry (chole) served with deep-fried, fluffy leavened bread (bhature). The combination of robust spices, soft chickpeas, and crispy-soft bread is immensely satisfying.",
    ingredients: [
        "For the Chole (Chickpea Curry):",
        "1.5 cups dried chickpeas (or 2 cans, drained)",
        "2 large onions, finely chopped",
        "3 tomatoes, pureed",
        "2-inch ginger, grated",
        "6-8 garlic cloves, minced",
        "2 green chilies, slit",
        "1 tsp cumin seeds",
        "1 bay leaf",
        "2 tsp coriander powder",
        "1.5 tsp cumin powder",
        "1 tsp red chili powder",
        "½ tsp turmeric powder",
        "1 tsp garam masala",
        "1 tsp amchur (dry mango powder)",
        "1 tea bag (for color, traditional)",
        "3 tbsp oil",
        "Salt to taste",
        "Fresh coriander leaves, chopped",
        "For the Bhature:",
        "2 cups all-purpose flour (maida)",
        "½ cup semolina (sooji)",
        "¼ cup yogurt",
        "1 tsp sugar",
        "1 tsp baking powder",
        "½ tsp baking soda",
        "2 tbsp oil",
        "Water as needed",
        "Oil for deep frying"
    ],
    steps: [
        "Soak chickpeas overnight in water with 1 tsp salt. Next day, pressure cook with fresh water, salt, and the tea bag (for dark color) for 5-6 whistles until soft. Drain and discard tea bag.",
        "Heat oil in a large pan. Add cumin seeds and bay leaf. Add onions and sauté until golden brown. Add ginger, garlic, green chilies and sauté for 2 minutes.",
        "Add tomato puree and cook until oil separates. Add all dry spices (coriander, cumin, chili, turmeric) and cook for 1 minute.",
        "Add boiled chickpeas along with 1.5 cups water. Mix well, bring to boil, then simmer for 15-20 minutes. Mash some chickpeas to thicken gravy.",
        "Add garam masala and amchur. Adjust salt. Garnish with fresh coriander. Keep chole hot.",
        "For bhature: Mix flour, semolina, sugar, baking powder, baking soda, and salt. Add yogurt and oil. Knead into soft dough using water. Cover and rest for 3-4 hours.",
        "Divide dough into balls. Roll each into oval/round shape about ¼ inch thick.",
        "Heat oil for deep frying. Gently slide one bhatura into hot oil. Press with slotted spoon until it puffs up. Flip and fry until golden. Drain on paper towels.",
        "Serve hot puffed bhature immediately with spicy chole, along with sliced onions, lemon wedges, and pickle."
    ]
},

{
    id: 9, 
    title: "Chicken 65",
    category: "dinner",
    image: "chicken65.jpg",
    description: "Chicken 65 is an iconic, fiery South Indian starter that has become a beloved dinner dish across India. This deep-fried chicken is renowned for its vibrant red color, intense heat from red chilies, and a powerful burst of flavor from curry leaves, ginger, and garlic. Crispy on the outside and tender inside, it's a bold and addictive dish often served as a main course with rice or as a party favorite.",
    ingredients: [
        "For the Chicken Marinade:",
        "500g boneless chicken, cut into 1-inch pieces",
        "2 tablespoons ginger-garlic paste",
        "1 tablespoon red chili powder (adjust to taste)",
        "1 teaspoon turmeric powder",
        "1 tablespoon lemon juice",
        "2 tablespoons rice flour",
        "2 tablespoons corn flour",
        "1 egg white",
        "1 teaspoon black pepper powder",
        "Salt to taste",
        "For the Tempering/Tadka:",
        "2 tablespoons oil",
        "1 tablespoon finely chopped garlic",
        "1 tablespoon finely chopped ginger",
        "10-12 fresh curry leaves",
        "3-4 dried red chilies, broken",
        "1 tablespoon red chili flakes",
        "1 teaspoon garam masala",
        "½ teaspoon chaat masala",
        "1 tablespoon soy sauce",
        "1 tablespoon lemon juice",
        "2 tablespoons fresh coriander leaves, chopped",
        "Oil for deep frying"
    ],
    steps: [
        "Marinate the Chicken: In a large bowl, combine chicken pieces with ginger-garlic paste, red chili powder, turmeric, lemon juice, black pepper, and salt. Mix well. Add rice flour, corn flour, and egg white. Mix until the chicken is well-coated. Cover and refrigerate for at least 1 hour (or overnight for best flavor).",
        "First Fry: Heat oil for deep frying in a kadai or pan. Fry the marinated chicken pieces in batches on medium-high heat until they are cooked through and lightly golden (about 6-8 minutes). Remove and drain on paper towels.",
        "Second Fry (Optional for Extra Crispiness): Increase the oil heat to high. Briefly fry the chicken pieces again for 30-45 seconds until deep golden and very crispy. Drain and set aside.",
        "Prepare the Tempering: Heat 2 tablespoons of oil in a separate pan or wok. Add dried red chilies and curry leaves – they will splutter. Add chopped ginger and garlic. Sauté for a minute until fragrant, taking care not to burn.",
        "Combine and Toss: Add the fried chicken to the pan. Quickly add red chili flakes, garam masala, and chaat masala. Drizzle soy sauce and lemon juice over the chicken.",
        "Final Toss: Toss everything together on high heat for 1-2 minutes until the chicken is evenly coated and heated through.",
        "Garnish and Serve: Turn off the heat. Garnish with fresh coriander leaves. Serve immediately as a fiery main dish or with lemon wedges and sliced onions on the side."
    ]
},

{
    id: 10, 
    title: "Dal Tadka",
    category: "lunch",
    image: "daltadka.webp",
    description: "A quintessential North Indian comfort food, Dal Tadka is a creamy, flavorful lentil dish defined by its 'tadka'—a sizzling tempering of spices in hot ghee or oil[citation:4][citation:6]. This 'restaurant-style' version combines multiple lentils for a rich texture and uses a special smoking technique (dhungar) to achieve its signature smoky aroma[citation:1][citation:7]. It's a protein-packed, soul-satisfying dish perfect with steamed rice or flatbreads[citation:3][citation:6].",
    ingredients: [
        "For Cooking Lentils (Dal):",
        "½ cup toor dal (split pigeon peas)",
        "¼ cup moong dal (split yellow lentils)",
        "¼ cup chana dal (split Bengal gram)",
        "1 teaspoon turmeric powder",
        "1 teaspoon salt",
        "4 cups water",
        "For the Onion-Tomato Masala (Base):",
        "1.5 tablespoons ghee or oil",
        "1 teaspoon cumin seeds",
        "1 medium onion, finely chopped",
        "1 tablespoon ginger-garlic paste (or fresh, minced)",
        "1-2 green chilies, slit or chopped",
        "2 medium tomatoes, finely chopped",
        "½ teaspoon red chili powder",
        "½ teaspoon garam masala",
        "For the Final Tadka (Tempering):",
        "2 tablespoons ghee",
        "1 teaspoon cumin seeds",
        "2-3 dried red chilies",
        "4-5 garlic cloves, sliced",
        "A generous pinch of asafoetida (hing)",
        "1 teaspoon kasuri methi (dried fenugreek leaves)",
        "For Garnish:",
        "2 tablespoons fresh coriander leaves",
        "1 tablespoon fresh cream (optional)",
        "Lemon wedges"
    ],
    steps: [
        "Prepare the Dal: Rinse all the lentils (toor, moong, chana dal) until the water runs clear. Add them to a pressure cooker with turmeric, salt, and water. Pressure cook for 4-5 whistles or until completely soft and mushy. Mash lightly and set aside.",
        "Make the Masala Base: In a separate pan, heat ghee/oil. Add cumin seeds and let them splutter. Add chopped onions and sauté until golden. Add ginger-garlic paste and green chilies; sauté for a minute until fragrant. Add tomatoes and cook until soft and the oil starts to separate from the mixture. Stir in red chili powder and garam masala.",
        "Combine Dal and Masala: Add the cooked, mashed dal to the masala base. Mix well and simmer for 5-7 minutes. Adjust consistency with hot water if too thick. The dal should be creamy but flowing. Stir in kasuri methi.",
        "Optional Smoking (Dhungar Method): For a restaurant-style smoky flavor, place a small steel bowl in the center of the hot dal. Heat a piece of charcoal over an open flame until red-hot. Carefully place it in the bowl. Pour ½ teaspoon of ghee over the charcoal, cover the pan immediately, and let the smoke infuse for 3-5 minutes. Then, carefully remove the bowl.",
        "Prepare the Final Tadka: Just before serving, heat ghee in a small tadka pan. Add cumin seeds and let them crackle. Add dried red chilies, sliced garlic, and asafoetida. Fry until the garlic turns golden (do not burn).",
        "Finish and Serve: Immediately pour the sizzling tadka over the hot dal. It will sizzle and release incredible aromas. Garnish with fresh coriander and a drizzle of cream (if using). Serve immediately with steamed basmati rice, jeera rice, roti, or naan."
    ]
}
,
{
    id: 11, 
    title: "Paneer Butter Masala (Butter Paneer)",
    category: "dinner",
    image: "Paneer.jpg",
    description: "Paneer Butter Masala is a rich and creamy North Indian curry that is the vegetarian counterpart to the famous Butter Chicken[citation:2][citation:3]. Soft cubes of paneer (Indian cottage cheese) are simmered in a luxurious, silky sauce made from tomatoes, onions, cashews, butter, and cream. This dish is mildly spiced, with a delicate balance of sweet and tangy flavors, making it a universally loved restaurant-style favorite[citation:1][citation:6].",
    ingredients: [
        "For the Curry Base:",
        "250-300 grams paneer, cut into cubes",
        "3-4 medium tomatoes, roughly chopped (about 2 cups)",
        "1 large white or yellow onion, roughly chopped",
        "10-15 raw cashew nuts",
        "1-inch ginger, roughly chopped",
        "4-6 garlic cloves",
        "1-2 green cardamom pods",
        "Optional whole spices: 1 bay leaf, ½ inch cinnamon stick",
        "For the Gravy & Tempering:",
        "2-3 tablespoons unsalted butter",
        "1 tablespoon oil (to prevent butter from burning)",
        "1 teaspoon Kashmiri red chili powder (for color and mild heat)",
        "½ - 1 teaspoon garam masala",
        "½ teaspoon turmeric powder",
        "1 teaspoon kasuri methi (dried fenugreek leaves)",
        "3-4 tablespoons heavy cream",
        "1 teaspoon sugar or jaggery (to balance acidity)",
        "Salt to taste",
        "Fresh coriander leaves, for garnish"
    ],
    steps: [
        "Prep Ingredients: Soak cashew nuts in hot water for 15-20 minutes. Roughly chop tomatoes, onion, ginger, and garlic. Cut paneer into cubes.",
        "Make the Base Paste: Heat 1 tbsp oil in a pan. Sauté whole spices (cardamom, bay leaf, etc.) for a few seconds. Add onions, ginger, and garlic; sauté until onions are soft. Add tomatoes, soaked cashews, and a little water. Cover and cook until tomatoes are completely mushy (about 10-15 minutes). Let it cool, then remove whole spices and blend into a very smooth paste.",
        "Cook the Gravy: In the same pan, heat butter with 1 tsp oil. Add Kashmiri red chili powder and fry for a few seconds. Pour in the blended paste. Cook on medium heat, stirring often, until the mixture thickens and you see butter separating at the edges (about 10-12 minutes).",
        "Season and Finish: Add garam masala, sugar, salt, and kasuri methi. Stir in cream. Gently add the paneer cubes. Simmer on low heat for just 2-3 minutes until the paneer is warmed through. Do not overcook, as paneer can become rubbery.",
        "Serve: Garnish with fresh coriander and a drizzle of cream. Serve hot with butter naan, tandoori roti, or jeera rice."
    ]
}



        ];
        const hamburgerMenu = document.getElementById('hamburgerMenu');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('mainContent');
        const recipeList = document.getElementById('recipeList');
        const recipeTitle = document.getElementById('recipeTitle');
        const recipeImage = document.getElementById('recipeImage');
        const recipeCategory = document.getElementById('recipeCategory');
        const recipeDescription = document.getElementById('recipeDescription');
        const ingredientsList = document.getElementById('ingredientsList');
        const recipesTrack = document.getElementById('recipesTrack');
        const saveRecipeBtn = document.getElementById('saveRecipeBtn');
        const printRecipeBtn = document.getElementById('printRecipeBtn');
        
        const carouselSlides = document.querySelectorAll('.carousel-slide');
        const carouselDots = document.querySelectorAll('.carousel-dot');
        const carouselPrev = document.getElementById('carouselPrev');
        const carouselNext = document.getElementById('carouselNext');
        
        const stepsSlides = document.querySelectorAll('.steps-slide');
        const stepsPrev = document.getElementById('stepsPrev');
        const stepsNext = document.getElementById('stepsNext');
        
        const recipesPrev = document.getElementById('recipesPrev');
        const recipesNext = document.getElementById('recipesNext');
        
        let currentCarouselIndex = 0;
        let currentStepIndex = 0;
        let currentRecipeIndex = 0;
        let currentCategory = 'all';
        
        function initApp() {
            populateRecipeList();
        
            setupEventListeners();
            
            loadRecipe(recipes[0]);
            
            populateSimilarRecipes();
            
            startCarouselAutoplay();
        }
        
        function populateRecipeList() {
            recipeList.innerHTML = '';
            
            recipes.forEach(recipe => {
                const li = document.createElement('li');
                li.textContent = recipe.title;
                li.dataset.id = recipe.id;
                
                if (recipe.id === 1) {
                    li.classList.add('active');
                }
                
                li.addEventListener('click', () => {
                    document.querySelectorAll('.recipe-list li').forEach(item => {
                        item.classList.remove('active');
                    });
                    
                    li.classList.add('active');
                    
                    const selectedRecipe = recipes.find(r => r.id === recipe.id);
                    loadRecipe(selectedRecipe);
                });
                
                recipeList.appendChild(li);
            });
        }
        
        function loadRecipe(recipe) {
            recipeTitle.textContent = recipe.title;
            recipeImage.src = recipe.image;
            recipeImage.alt = recipe.title;
            recipeCategory.querySelector('span').textContent = recipe.category.charAt(0).toUpperCase() + recipe.category.slice(1);
            recipeDescription.textContent = recipe.description;
            
            ingredientsList.innerHTML = '';
            recipe.ingredients.forEach(ingredient => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas fa-check-circle"></i> ${ingredient}`;
                ingredientsList.appendChild(li);
            });
            
            updateRecipeSteps(recipe);
            
            populateSimilarRecipes();
            
            document.querySelectorAll('.recipe-list li').forEach(item => {
                item.classList.remove('active');
                if (parseInt(item.dataset.id) === recipe.id) {
                    item.classList.add('active');
                }
            });
        }
        
        function updateRecipeSteps(recipe) {
            const stepsContainer = document.querySelector('.steps-container');
            
            stepsContainer.innerHTML = '';
            
            recipe.steps.forEach((step, index) => {
                const stepSlide = document.createElement('div');
                stepSlide.className = `steps-slide ${index === 0 ? 'active' : ''}`;
                stepSlide.id = `step${index + 1}`;
                stepSlide.innerHTML = `
                    <div class="step-number">${index + 1}</div>
                    <h3>Step ${index + 1}</h3>
                    <p>${step}</p>
                `;
                stepsContainer.appendChild(stepSlide);
            });
            
            const stepsPrevBtn = document.createElement('button');
            stepsPrevBtn.className = 'slider-nav prev';
            stepsPrevBtn.id = 'stepsPrev';
            stepsPrevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            
            const stepsNextBtn = document.createElement('button');
            stepsNextBtn.className = 'slider-nav next';
            stepsNextBtn.id = 'stepsNext';
            stepsNextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            
            stepsContainer.appendChild(stepsPrevBtn);
            stepsContainer.appendChild(stepsNextBtn);
            
            document.getElementById('stepsPrev').addEventListener('click', showPrevStep);
            document.getElementById('stepsNext').addEventListener('click', showNextStep);
            
            currentStepIndex = 0;
        }
        
        function populateSimilarRecipes() {
            recipesTrack.innerHTML = '';
            
            const currentRecipe = recipes.find(r => r.title === recipeTitle.textContent);
            const currentCategory = currentRecipe ? currentRecipe.category : 'lunch';
            
            const similarRecipes = recipes.filter(recipe => 
                recipe.category === currentCategory && recipe.title !== recipeTitle.textContent
            );
            
        
            if (similarRecipes.length < 6) {
                const otherRecipes = recipes.filter(recipe => 
                    recipe.category !== currentCategory && recipe.title !== recipeTitle.textContent
                ).slice(0, 6 - similarRecipes.length);
                
                similarRecipes.push(...otherRecipes);
            }
            
            
            similarRecipes.forEach(recipe => {
                const recipeCard = document.createElement('div');
                recipeCard.className = 'recipe-card';
                recipeCard.innerHTML = `
                    <img src="${recipe.image}" alt="${recipe.title}" class="recipe-card-img">
                    <div class="recipe-card-content">
                        <h4 class="recipe-card-title">${recipe.title}</h4>
                        <p class="recipe-card-category">${recipe.category.charAt(0).toUpperCase() + recipe.category.slice(1)}</p>
                    </div>
                `;
                
                recipeCard.addEventListener('click', () => {
                    loadRecipe(recipe);
                    
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
                
                recipesTrack.appendChild(recipeCard);
            });
            
            currentRecipeIndex = 0;
            updateRecipesSliderPosition();
        }
        
        function updateRecipesSliderPosition() {
            const cardWidth = 250 + 24; 
            const translateX = -currentRecipeIndex * cardWidth;
            recipesTrack.style.transform = `translateX(${translateX}px)`;
        }
        
        function showCarouselSlide(index) {
            carouselSlides.forEach(slide => {
                slide.classList.remove('active');
            });
            
            carouselDots.forEach(dot => {
                dot.classList.remove('active');
            });
            
            carouselSlides[index].classList.add('active');
            carouselDots[index].classList.add('active');
            
            currentCarouselIndex = index;
        }
        
        function showNextCarouselSlide() {
            let nextIndex = currentCarouselIndex + 1;
            if (nextIndex >= carouselSlides.length) {
                nextIndex = 0;
            }
            showCarouselSlide(nextIndex);
        }
        
        function showPrevCarouselSlide() {
            let prevIndex = currentCarouselIndex - 1;
            if (prevIndex < 0) {
                prevIndex = carouselSlides.length - 1;
            }
            showCarouselSlide(prevIndex);
        }
        
        function showNextStep() {
            const allSteps = document.querySelectorAll('.steps-slide');
            allSteps[currentStepIndex].classList.remove('active');
            
            currentStepIndex++;
            if (currentStepIndex >= allSteps.length) {
                currentStepIndex = 0;
            }
            
            allSteps[currentStepIndex].classList.add('active');
        }
        
        function showPrevStep() {
            const allSteps = document.querySelectorAll('.steps-slide');
            allSteps[currentStepIndex].classList.remove('active');
            
            currentStepIndex--;
            if (currentStepIndex < 0) {
                currentStepIndex = allSteps.length - 1;
            }
            
            allSteps[currentStepIndex].classList.add('active');
        }
        
        function showNextRecipe() {
            const totalRecipes = document.querySelectorAll('.recipe-card').length;
            const visibleRecipes = Math.floor(recipesTrack.parentElement.offsetWidth / (250 + 24));
            
            if (currentRecipeIndex < totalRecipes - visibleRecipes) {
                currentRecipeIndex++;
                updateRecipesSliderPosition();
            }
        }
        
        function showPrevRecipe() {
            if (currentRecipeIndex > 0) {
                currentRecipeIndex--;
                updateRecipesSliderPosition();
            }
        }
        
        function startCarouselAutoplay() {
            setInterval(showNextCarouselSlide, 5000);
        }
        
        function setupEventListeners() {
            hamburgerMenu.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });
            
            document.addEventListener('click', (e) => {
                if (window.innerWidth <= 768 && 
                    !sidebar.contains(e.target) && 
                    !hamburgerMenu.contains(e.target) &&
                    sidebar.classList.contains('active')) {
                    sidebar.classList.remove('active');
                }
            });
            
            document.querySelectorAll('.recipe-categories li').forEach(item => {
                item.addEventListener('click', () => {
                    document.querySelectorAll('.recipe-categories li').forEach(li => {
                        li.classList.remove('active');
                    });
                    
                    item.classList.add('active');
                    
                    currentCategory = item.dataset.category;
                    filterRecipesByCategory();
                });
            });

            carouselPrev.addEventListener('click', showPrevCarouselSlide);
            carouselNext.addEventListener('click', showNextCarouselSlide);
            
            carouselDots.forEach(dot => {
                dot.addEventListener('click', () => {
                    const index = parseInt(dot.dataset.index);
                    showCarouselSlide(index);
                });
            });
            
            stepsPrev.addEventListener('click', showPrevStep);
            stepsNext.addEventListener('click', showNextStep);
            
            recipesPrev.addEventListener('click', showPrevRecipe);
            recipesNext.addEventListener('click', showNextRecipe);
            
            saveRecipeBtn.addEventListener('click', () => {
                
                saveRecipeBtn.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    saveRecipeBtn.style.animation = '';
                }, 500);
                
                alert(`"${recipeTitle.textContent}" has been saved to your recipe book!`);
            });
            
            printRecipeBtn.addEventListener('click', () => {
                
                printRecipeBtn.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    printRecipeBtn.style.animation = '';
                }, 500);
                
                
                alert(`Printing "${recipeTitle.textContent}" recipe...`);
            
            });
            
        
            window.addEventListener('resize', () => {
                updateRecipesSliderPosition();
                
                if (window.innerWidth > 768 && sidebar.classList.contains('active')) {
                    sidebar.classList.remove('active');
                }
            });
        }
        
        function filterRecipesByCategory() {
            const recipeItems = document.querySelectorAll('.recipe-list li');
            
            recipeItems.forEach(item => {
                const recipeId = parseInt(item.dataset.id);
                const recipe = recipes.find(r => r.id === recipeId);
                
                if (currentCategory === 'all' || recipe.category === currentCategory) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
            
            const firstVisible = document.querySelector('.recipe-list li[style="display: flex;"]');
            if (firstVisible && !firstVisible.classList.contains('active')) {
                document.querySelectorAll('.recipe-list li').forEach(li => {
                    li.classList.remove('active');
                });
                
                firstVisible.classList.add('active');
                
                const selectedRecipe = recipes.find(r => r.id === parseInt(firstVisible.dataset.id));
                loadRecipe(selectedRecipe);
            }
        }
        
        document.addEventListener('DOMContentLoaded', initApp);
