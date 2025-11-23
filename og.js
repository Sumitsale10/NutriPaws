function petFoodApp() {
    return {
        petType: '',
        breed: '',
        age: '',
        weight: '',
        activityLevel: '',
        healthIssues: '',
        recommendations: [],
        nearbyShops: [],
        userLocation: null,
        map: null,
        ageRangeMessage: '', // {{ edit_1 }}

        // Method to update age range message based on selected pet type
        updateAgeRangeMessage() { // {{ edit_2 }}
            switch (this.petType) {
                case 'dog':
                case 'cat':
                    this.ageRangeMessage = 'Acceptable age range: 0-20 years';
                    break;
                case 'rabbit':
                    this.ageRangeMessage = 'Acceptable age range: 0-12 years';
                    break;
                case 'bird':
                    this.ageRangeMessage = 'Acceptable age range: 1-50 years';
                    break;
                case 'hamster':
                    this.ageRangeMessage = 'Acceptable age range: 0-3 years';
                    break;
                default:
                    this.ageRangeMessage = '';
            }
        },

        async recommendFood() {
            if (!this.petType || !this.age || !this.weight || !this.activityLevel) {
                alert('Please fill in all required fields');
                return;
            }

            this.recommendations = this.generateRecommendations();
            await this.getNearbyShops();

            this.$nextTick(() => {
                this.generateNutritionChart();
                this.compareProducts();
                this.initMap(); // {{ edit_1 }} - Moved initMap call here
            });
        },

        generateRecommendations() {
            const foods = [
                { "id": 20, "name": "Premium Holistic Blend", "description": "Balanced nutrition for overall health and vitality", "price": 2999, "protein": "26", "fat": "15", "fiber": "4", "suitableFor": ["dog"], "goodFor": ["allergies", "sensitive stomach"], "ageRange": [0, 10], "activityLevels": ["low", "medium", "high"] },
                { "id": 21, "name": "Grain-Free Performance Formula", "description": "High-protein, grain-free diet for active dogs", "price": 3499, "protein": "32", "fat": "18", "fiber": "3", "suitableFor": ["dog"], "goodFor": ["high energy", "muscle maintenance"], "ageRange": [1, 7], "activityLevels": ["medium", "high"] },
                { "id": 22, "name": "Senior Vitality Blend", "description": "Specially formulated for the needs of older dogs", "price": 3199, "protein": "24", "fat": "12", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["joint health", "digestive health"], "ageRange": [7, 20], "activityLevels": ["low", "medium"] },
                { "id": 23, "name": "Puppy Growth Support", "description": "Nutrient-rich formula for growing puppies", "price": 3299, "protein": "30", "fat": "20", "fiber": "3", "suitableFor": ["dog"], "goodFor": ["growth", "brain development"], "ageRange": [0, 2], "activityLevels": ["medium", "high"] },
                { "id": 24, "name": "Weight Management Canine", "description": "Low-calorie option to help maintain a healthy weight for dogs", "price": 2899, "protein": "28", "fat": "9", "fiber": "6", "suitableFor": ["dog"], "goodFor": ["weight control", "diabetes management"], "ageRange": [1, 15], "activityLevels": ["low", "medium"] },
                { "id": 25, "name": "Feline Indoor Formula", "description": "Tailored nutrition for indoor cats", "price": 2799, "protein": "32", "fat": "14", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["hairball control", "weight management"], "ageRange": [1, 15], "activityLevels": ["low", "medium"] },
                { "id": 26, "name": "Kitten Development Blend", "description": "Nutrient-dense formula for growing kittens", "price": 3099, "protein": "34", "fat": "20", "fiber": "3", "suitableFor": ["cat"], "goodFor": ["growth", "immune support"], "ageRange": [0, 1], "activityLevels": ["medium", "high"] },
                { "id": 27, "name": "Senior Feline Care", "description": "Easy-to-digest formula for older cats", "price": 3199, "protein": "28", "fat": "15", "fiber": "4", "suitableFor": ["cat"], "goodFor": ["joint health", "kidney support"], "ageRange": [7, 20], "activityLevels": ["low", "medium"] },
                { "id": 28, "name": "Active Cat Nutrition", "description": "High-energy formula for active cats", "price": 3299, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["cat"], "goodFor": ["muscle maintenance", "energy"], "ageRange": [1, 10], "activityLevels": ["medium", "high"] },
                { "id": 29, "name": "Sensitive Stomach Feline", "description": "Gentle formula for cats with digestive sensitivities", "price": 3399, "protein": "30", "fat": "18", "fiber": "4", "suitableFor": ["cat"], "goodFor": ["digestive health", "food sensitivities"], "ageRange": [1, 15], "activityLevels": ["low", "medium", "high"] },
                { "id": 30, "name": "Rabbit Delight", "description": "Balanced nutrition for pet rabbits", "price": 1999, "protein": "14", "fat": "2", "fiber": "25", "suitableFor": ["rabbit"], "goodFor": ["dental health", "digestive health"], "ageRange": [0, 12], "activityLevels": ["low", "medium"] },
                { "id": 31, "name": "Junior Rabbit Blend", "description": "Nutrient-rich food for young rabbits", "price": 2199, "protein": "16", "fat": "3", "fiber": "22", "suitableFor": ["rabbit"], "goodFor": ["growth", "dental health"], "ageRange": [0, 1], "activityLevels": ["medium", "high"] },
                { "id": 32, "name": "Senior Rabbit Care", "description": "Easy-to-digest formula for older rabbits", "price": 2299, "protein": "12", "fat": "2", "fiber": "27", "suitableFor": ["rabbit"], "goodFor": ["joint health", "weight management"], "ageRange": [6, 12], "activityLevels": ["low", "medium"] },
                { "id": 33, "name": "Parrot Paradise Blend", "description": "Nutrient-rich mix for parrots and large birds", "price": 2499, "protein": "15", "fat": "6", "fiber": "10", "suitableFor": ["parrot", "bird"], "goodFor": ["feather health", "beak strength"], "ageRange": [1, 50], "activityLevels": ["medium", "high"] },
                { "id": 34, "name": "Canary Seed Mix", "description": "Balanced seed mix for canaries and small birds", "price": 1799, "protein": "12", "fat": "4", "fiber": "8", "suitableFor": ["bird"], "goodFor": ["singing health", "plumage"], "ageRange": [0, 10], "activityLevels": ["low", "medium"] },
                { "id": 35, "name": "Tropical Bird Feast", "description": "Colorful and nutritious mix for tropical birds", "price": 2699, "protein": "14", "fat": "7", "fiber": "9", "suitableFor": ["parrot", "bird"], "goodFor": ["immune support", "vibrant feathers"], "ageRange": [1, 30], "activityLevels": ["medium", "high"] },
                { "id": 36, "name": "Hamster Harmony Mix", "description": "Complete diet for happy hamsters", "price": 999, "protein": "16", "fat": "7", "fiber": "10", "suitableFor": ["hamster"], "goodFor": ["dental health", "foraging behavior"], "ageRange": [0, 3], "activityLevels": ["medium", "high"] },
                { "id": 37, "name": "Dwarf Hamster Delight", "description": "Specially formulated for dwarf hamster species", "price": 1099, "protein": "18", "fat": "6", "fiber": "12", "suitableFor": ["hamster"], "goodFor": ["energy", "coat health"], "ageRange": [0, 3], "activityLevels": ["high"] },
                { "id": 38, "name": "Senior Hamster Blend", "description": "Gentle nutrition for older hamsters", "price": 1199, "protein": "14", "fat": "5", "fiber": "14", "suitableFor": ["hamster"], "goodFor": ["weight management", "easy digestion"], "ageRange": [2, 3], "activityLevels": ["low", "medium"] },
                { "id": 39, "name": "Adult Dog Chicken Recipe", "description": "Chicken-based recipe for adult dogs", "price": 2899, "protein": "25", "fat": "15", "fiber": "4", "suitableFor": ["dog"], "goodFor": ["skin health"], "ageRange": [1, 10], "activityLevels": ["medium", "high"] },
                { "id": 40, "name": "Grain-Free Salmon Recipe", "description": "Salmon-based grain-free diet for dogs", "price": 3599, "protein": "30", "fat": "18", "fiber": "3", "suitableFor": ["dog"], "goodFor": ["skin health", "shiny coat"], "ageRange": [1, 10], "activityLevels": ["medium", "high"] },
                { "id": 41, "name": "Turkey & Sweet Potato Recipe", "description": "Turkey and sweet potato recipe for dogs", "price": 3299, "protein": "28", "fat": "12", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["weight management"], "ageRange": [1, 10], "activityLevels": ["low", "medium"] },
                { "id": 42, "name": "Lamb & Rice Formula", "description": "Lamb and rice formula for sensitive dogs", "price": 2999, "protein": "24", "fat": "14", "fiber": "4", "suitableFor": ["dog"], "goodFor": ["sensitive stomach"], "ageRange": [1, 10], "activityLevels": ["low", "medium"] },
                { "id": 43, "name": "Beef & Barley Recipe", "description": "Beef and barley recipe for adult dogs", "price": 3199, "protein": "26", "fat": "15", "fiber": "4", "suitableFor": ["dog"], "goodFor": ["muscle maintenance"], "ageRange": [1, 10], "activityLevels": ["medium", "high"] },
                { "id": 44, "name": "Indoor Cat Formula", "description": "Special formula for indoor cats", "price": 2799, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["weight control"], "ageRange": [1, 15], "activityLevels": ["low", "medium"] },
                { "id": 45, "name": "Outdoor Cat Formula", "description": "Nutrition for outdoor cats", "price": 2899, "protein": "32", "fat": "14", "fiber": "4", "suitableFor": ["cat"], "goodFor": ["energy"], "ageRange": [1, 15], "activityLevels": ["medium", "high"] },
                { "id": 46, "name": "Kitten Growth Formula", "description": "Growth formula for kittens", "price": 3099, "protein": "34", "fat": "20", "fiber": "3", "suitableFor": ["cat"], "goodFor": ["growth"], "ageRange": [0, 1], "activityLevels": ["medium", "high"] },
                { "id": 47, "name": "Senior Cat Formula", "description": "Nutrition for senior cats", "price": 3199, "protein": "28", "fat": "15", "fiber": "4", "suitableFor": ["cat"], "goodFor": ["joint health"], "ageRange": [7, 20], "activityLevels": ["low", "medium"] },
                { "id": 48, "name": "Rabbit Pellets", "description": "Nutritional pellets for rabbits", "price": 1999, "protein": "16", "fat": "2", "fiber": "25", "suitableFor": ["rabbit"], "goodFor": ["dental health"], "ageRange": [0, 12], "activityLevels": ["low", "medium"] },
                { "id": 49, "name": "Timothy Hay", "description": "High-fiber hay for rabbits", "price": 1499, "protein": "8", "fat": "1", "fiber": "30", "suitableFor": ["rabbit"], "goodFor": ["digestive health"], "ageRange": [0, 12], "activityLevels": ["low", "medium"] },
                { "id": 50, "name": "Parakeet Seed Mix", "description": "Seed mix for parakeets", "price": 999, "protein": "12", "fat": "4", "fiber": "8", "suitableFor": ["bird"], "goodFor": ["energy"], "ageRange": [0, 10], "activityLevels": ["low", "medium"] },
                { "id": 51, "name": "Cockatiel Pellets", "description": "Pellets for cockatiels", "price": 1099, "protein": "14", "fat": "5", "fiber": "7", "suitableFor": ["bird"], "goodFor": ["feather health"], "ageRange": [0, 10], "activityLevels": ["low", "medium"] },
                { "id": 52, "name": "Budgie Food", "description": "Special food for budgies", "price": 899, "protein": "10", "fat": "3", "fiber": "6", "suitableFor": ["bird"], "goodFor": ["health"], "ageRange": [0, 10], "activityLevels": ["low", "medium"] },
                { "id": 53, "name": "Canary Pellets", "description": "Pellets for canaries", "price": 999, "protein": "12", "fat": "4", "fiber": "8", "suitableFor": ["bird"], "goodFor": ["singing health"], "ageRange": [0, 10], "activityLevels": ["low", "medium"] },
                { "id": 54, "name": "Tropical Bird Mix", "description": "Nutritious mix for tropical birds", "price": 1299, "protein": "15", "fat": "6", "fiber": "10", "suitableFor": ["parrot", "bird"], "goodFor": ["immune support"], "ageRange": [1, 30], "activityLevels": ["medium", "high"] },
                { "id": 55, "name": "Hamster Food Mix", "description": "Complete diet for hamsters", "price": 999, "protein": "16", "fat": "7", "fiber": "10", "suitableFor": ["hamster"], "goodFor": ["dental health"], "ageRange": [0, 3], "activityLevels": ["medium", "high"] },
                { "id": 56, "name": "Gerbil Food Mix", "description": "Special food for gerbils", "price": 899, "protein": "14", "fat": "5", "fiber": "8", "suitableFor": ["gerbil"], "goodFor": ["health"], "ageRange": [0, 3], "activityLevels": ["medium", "high"] },
                { "id": 57, "name": "Ferret Food", "description": "High-protein food for ferrets", "price": 1999, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["ferret"], "goodFor": ["energy"], "ageRange": [0, 5], "activityLevels": ["medium", "high"] },
                { "id": 58, "name": "Adult Dog Beef Recipe", "description": "Beef-based recipe for adult dogs", "price": 2999, "protein": "26", "fat": "15", "fiber": "4", "suitableFor": ["dog"], "goodFor": ["muscle maintenance"], "ageRange": [1, 10], "activityLevels": ["medium", "high"] },
                { "id": 59, "name": "Adult Dog Lamb Recipe", "description": "Lamb-based recipe for adult dogs", "price": 2999, "protein": "25", "fat": "14", "fiber": "4", "suitableFor": ["dog"], "goodFor": ["muscle maintenance"], "ageRange": [1, 10], "activityLevels": ["medium", "high"] },
                { "id": 60, "name": "Adult Dog Fish Recipe", "description": "Fish-based recipe for adult dogs", "price": 2999, "protein": "27", "fat": "16", "fiber": "4", "suitableFor": ["dog"], "goodFor": ["skin health"], "ageRange": [1, 10], "activityLevels": ["medium", "high"] },
                { "id": 61, "name": "Puppy Chicken Recipe", "description": "Chicken-based recipe for puppies", "price": 3299, "protein": "30", "fat": "20", "fiber": "3", "suitableFor": ["dog"], "goodFor": ["growth"], "ageRange": [0, 1], "activityLevels": ["medium", "high"] },
                { "id": 62, "name": "Puppy Lamb Recipe", "description": "Lamb-based recipe for puppies", "price": 3299, "protein": "28", "fat": "18", "fiber": "3", "suitableFor": ["dog"], "goodFor": ["growth"], "ageRange": [0, 1], "activityLevels": ["medium", "high"] },
                { "id": 63, "name": "Puppy Fish Recipe", "description": "Fish-based recipe for puppies", "price": 3299, "protein": "29", "fat": "19", "fiber": "3", "suitableFor": ["dog"], "goodFor": ["growth"], "ageRange": [0, 1], "activityLevels": ["medium", "high"] },
                { "id": 64, "name": "Senior Dog Chicken Recipe", "description": "Chicken-based recipe for senior dogs", "price": 2899, "protein": "24", "fat": "12", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["joint health"], "ageRange": [7, 20], "activityLevels": ["low", "medium"] },
                { "id": 65, "name": "Senior Dog Beef Recipe", "description": "Beef-based recipe for senior dogs", "price": 2899, "protein": "23", "fat": "11", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["joint health"], "ageRange": [7, 20], "activityLevels": ["low", "medium"] },
                { "id": 66, "name": "Senior Dog Lamb Recipe", "description": "Lamb-based recipe for senior dogs", "price": 2899, "protein": "22", "fat": "10", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["joint health"], "ageRange": [7, 20], "activityLevels": ["low", "medium"] },
                { "id": 67, "name": "Senior Cat Chicken Recipe", "description": "Chicken-based recipe for senior cats", "price": 2799, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["joint health"], "ageRange": [7, 20], "activityLevels": ["low", "medium"] },
                { "id": 68, "name": "Senior Cat Beef Recipe", "description": "Beef-based recipe for senior cats", "price": 2799, "protein": "28", "fat": "11", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["joint health"], "ageRange": [7, 20], "activityLevels": ["low", "medium"] },
                { "id": 69, "name": "Senior Cat Fish Recipe", "description": "Fish-based recipe for senior cats", "price": 2799, "protein": "29", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["joint health"], "ageRange": [7, 20], "activityLevels": ["low", "medium"] },
                { "id": 70, "name": "Adult Cat Chicken Recipe", "description": "Chicken-based recipe for adult cats", "price": 2699, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["skin health"], "ageRange": [1, 15], "activityLevels": ["low", "medium"] },
                { "id": 71, "name": "Adult Cat Beef Recipe", "description": "Beef-based recipe for adult cats", "price": 2699, "protein": "28", "fat": "11", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["skin health"], "ageRange": [1, 15], "activityLevels": ["low", "medium"] },
                { "id": 72, "name": "Adult Cat Fish Recipe", "description": "Fish-based recipe for adult cats", "price": 2699, "protein": "29", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["skin health"], "ageRange": [1, 15], "activityLevels": ["low", "medium"] },
                { "id": 73, "name": "Adult Rabbit Food", "description": "Complete diet for adult rabbits", "price": 1999, "protein": "14", "fat": "2", "fiber": "25", "suitableFor": ["rabbit"], "goodFor": ["dental health"], "ageRange": [1, 12], "activityLevels": ["low", "medium"] },
                { "id": 74, "name": "Adult Guinea Pig Food", "description": "Complete diet for adult guinea pigs", "price": 1999, "protein": "16", "fat": "3", "fiber": "22", "suitableFor": ["guinea pig"], "goodFor": ["dental health"], "ageRange": [1, 5], "activityLevels": ["low", "medium"] },
                { "id": 75, "name": "Adult Ferret Food", "description": "High-protein food for adult ferrets", "price": 1999, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["ferret"], "goodFor": ["energy"], "ageRange": [1, 5], "activityLevels": ["medium", "high"] },
                { "id": 76, "name": "Adult Hedgehog Food", "description": "Special food for adult hedgehogs", "price": 1999, "protein": "25", "fat": "10", "fiber": "5", "suitableFor": ["hedgehog"], "goodFor": ["health"], "ageRange": [1, 5], "activityLevels": ["low", "medium"] },
                { "id": 77, "name": "Adult Chinchilla Food", "description": "Complete diet for adult chinchillas", "price": 1999, "protein": "18", "fat": "5", "fiber": "30", "suitableFor": ["chinchilla"], "goodFor": ["digestive health"], "ageRange": [1, 5], "activityLevels": ["low", "medium"] },
                { "id": 78, "name": "Adult Mouse Food", "description": "Complete diet for adult mice", "price": 999, "protein": "20", "fat": "5", "fiber": "10", "suitableFor": ["mouse"], "goodFor": ["health"], "ageRange": [1, 3], "activityLevels": ["low", "medium"] },
                { "id": 79, "name": "Adult Rat Food", "description": "Complete diet for adult rats", "price": 999, "protein": "22", "fat": "6", "fiber": "10", "suitableFor": ["rat"], "goodFor": ["health"], "ageRange": [1, 3], "activityLevels": ["low", "medium"] },
                { "id": 80, "name": "Adult Bird Food", "description": "Complete diet for adult birds", "price": 999, "protein": "18", "fat": "5", "fiber": "8", "suitableFor": ["bird"], "goodFor": ["health"], "ageRange": [1, 10], "activityLevels": ["low", "medium"] },
                { "id": 81, "name": "Adult Reptile Food", "description": "Complete diet for adult reptiles", "price": 1999, "protein": "20", "fat": "8", "fiber": "5", "suitableFor": ["reptile"], "goodFor": ["health"], "ageRange": [1, 5], "activityLevels": ["low", "medium"] },
                { "id": 82, "name": "Adult Amphibian Food", "description": "Complete diet for adult amphibians", "price": 1999, "protein": "22", "fat": "6", "fiber": "5", "suitableFor": ["amphibian"], "goodFor": ["health"], "ageRange": [1, 5], "activityLevels": ["low", "medium"] },
                { "id": 83, "name": "Adult Insect Food", "description": "Complete diet for adult insects", "price": 999, "protein": "15", "fat": "4", "fiber": "10", "suitableFor": ["insect"], "goodFor": ["health"], "ageRange": [1, 3], "activityLevels": ["low", "medium"] },
                { "id": 84, "name": "Adult Fish Food", "description": "Complete diet for adult fish", "price": 999, "protein": "30", "fat": "5", "fiber": "2", "suitableFor": ["fish"], "goodFor": ["health"], "ageRange": [1, 5], "activityLevels": ["low", "medium"] },
                { "id": 85, "name": "Adult Turtle Food", "description": "Complete diet for adult turtles", "price": 1999, "protein": "25", "fat": "8", "fiber": "5", "suitableFor": ["turtle"], "goodFor": ["health"], "ageRange": [1, 5], "activityLevels": ["low", "medium"] },
                { "id": 86, "name": "Adult Snail Food", "description": "Complete diet for adult snails", "price": 999, "protein": "20", "fat": "4", "fiber": "10", "suitableFor": ["snail"], "goodFor": ["health"], "ageRange": [1, 3], "activityLevels": ["low", "medium"] },
                { "id": 68, "name": "Adult Ferret Treats", "description": "High-protein treats for ferrets", "price": 999, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["ferret"], "goodFor": ["energy"], "ageRange": [0, 5], "activityLevels": ["medium", "high"] },
                { "id": 87, "name": "Adult Dog Treats", "description": "Healthy treats for dogs", "price": 999, "protein": "25", "fat": "10", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["training"], "ageRange": [0, 10], "activityLevels": ["medium", "high"] },
                { "id": 88, "name": "Adult Cat Treats", "description": "Healthy treats for cats", "price": 999, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["training"], "ageRange": [0, 15], "activityLevels": ["medium", "high"] },
                { "id": 89, "name": "Adult Rabbit Treats", "description": "Healthy treats for rabbits", "price": 999, "protein": "14", "fat": "2", "fiber": "25", "suitableFor": ["rabbit"], "goodFor": ["training"], "ageRange": [0, 12], "activityLevels": ["low", "medium"] },
                { "id": 90, "name": "Adult Guinea Pig Treats", "description": "Healthy treats for guinea pigs", "price": 999, "protein": "16", "fat": "3", "fiber": "22", "suitableFor": ["guinea pig"], "goodFor": ["training"], "ageRange": [0, 5], "activityLevels": ["low", "medium"] },
                { "id": 91, "name": "Adult Ferret Snacks", "description": "High-protein snacks for ferrets", "price": 999, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["ferret"], "goodFor": ["energy"], "ageRange": [0, 5], "activityLevels": ["medium", "high"] },
                { "id": 92, "name": "Adult Dog Biscuits", "description": "Crunchy biscuits for dogs", "price": 999, "protein": "25", "fat": "10", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["training"], "ageRange": [0, 10], "activityLevels": ["medium", "high"] },
                { "id": 93, "name": "Adult Cat Biscuits", "description": "Crunchy biscuits for cats", "price": 999, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["training"], "ageRange": [0, 15], "activityLevels": ["medium", "high"] },
                { "id": 94, "name": "Adult Rabbit Snacks", "description": "Crunchy snacks for rabbits", "price": 999, "protein": "14", "fat": "2", "fiber": "25", "suitableFor": ["rabbit"], "goodFor": ["training"], "ageRange": [0, 12], "activityLevels": ["low", "medium"] },
                { "id": 95, "name": "Adult Guinea Pig Snacks", "description": "Crunchy snacks for guinea pigs", "price": 999, "protein": "16", "fat": "3", "fiber": "22", "suitableFor": ["guinea pig"], "goodFor": ["training"], "ageRange": [0, 5], "activityLevels": ["low", "medium"] },
                { "id": 96, "name": "Adult Ferret Chews", "description": "High-protein chews for ferrets", "price": 999, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["ferret"], "goodFor": ["energy"], "ageRange": [0, 5], "activityLevels": ["medium", "high"] },
                { "id": 97, "name": "Adult Dog Chews", "description": "Chewy treats for dogs", "price": 999, "protein": "25", "fat": "10", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["training"], "ageRange": [0, 10], "activityLevels": ["medium", "high"] },
                { "id": 98, "name": "Adult Cat Chews", "description": "Chewy treats for cats", "price": 999, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["training"], "ageRange": [0, 15], "activityLevels": ["medium", "high"] },
                { "id": 99, "name": "Adult Rabbit Chews", "description": "Chewy treats for rabbits", "price": 999, "protein": "14", "fat": "2", "fiber": "25", "suitableFor": ["rabbit"], "goodFor": ["training"], "ageRange": [0, 12], "activityLevels": ["low", "medium"] },
                { "id": 100, "name": "Adult Guinea Pig Chews", "description": "Chewy treats for guinea pigs", "price": 999, "protein": "16", "fat": "3", "fiber": "22", "suitableFor": ["guinea pig"], "goodFor": ["training"], "ageRange": [0, 5], "activityLevels": ["low", "medium"] },
                { "id": 101, "name": "Adult Ferret Crunchies", "description": "High-protein crunchies for ferrets", "price": 999, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["ferret"], "goodFor": ["energy"], "ageRange": [0, 5], "activityLevels": ["medium", "high"] },
                { "id": 102, "name": "Adult Dog Crunchies", "description": "Crunchy treats for dogs", "price": 999, "protein": "25", "fat": "10", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["training"], "ageRange": [0, 10], "activityLevels": ["medium", "high"] },
                { "id": 103, "name": "Adult Cat Crunchies", "description": "Crunchy treats for cats", "price": 999, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["training"], "ageRange": [0, 15], "activityLevels": ["medium", "high"] },
                { "id": 104, "name": "Adult Rabbit Crunchies", "description": "Crunchy treats for rabbits", "price": 999, "protein": "14", "fat": "2", "fiber": "25", "suitableFor": ["rabbit"], "goodFor": ["training"], "ageRange": [0, 12], "activityLevels": ["low", "medium"] },
                { "id": 105, "name": "Adult Guinea Pig Crunchies", "description": "Crunchy treats for guinea pigs", "price": 999, "protein": "16", "fat": "3", "fiber": "22", "suitableFor": ["guinea pig"], "goodFor": ["training"], "ageRange": [0, 5], "activityLevels": ["low", "medium"] },
                { "id": 106, "name": "Adult Ferret Munchies", "description": "High-protein munchies for ferrets", "price": 999, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["ferret"], "goodFor": ["energy"], "ageRange": [0, 5], "activityLevels": ["medium", "high"] },
                { "id": 107, "name": "Adult Dog Munchies", "description": "Munchy treats for dogs", "price": 999, "protein": "25", "fat": "10", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["training"], "ageRange": [0, 10], "activityLevels": ["medium", "high"] },
                { "id": 108, "name": "Adult Cat Munchies", "description": "Munchy treats for cats", "price": 999, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["training"], "ageRange": [0, 15], "activityLevels": ["medium", "high"] },
                { "id": 109, "name": "Adult Rabbit Munchies", "description": "Munchy treats for rabbits", "price": 999, "protein": "14", "fat": "2", "fiber": "25", "suitableFor": ["rabbit"], "goodFor": ["training"], "ageRange": [0, 12], "activityLevels": ["low", "medium"] },
                { "id": 110, "name": "Adult Guinea Pig Munchies", "description": "Munchy treats for guinea pigs", "price": 999, "protein": "16", "fat": "3", "fiber": "22", "suitableFor": ["guinea pig"], "goodFor": ["training"], "ageRange": [0, 5], "activityLevels": ["low", "medium"] },
                { "id": 111, "name": "Adult Ferret Bites", "description": "High-protein bites for ferrets", "price": 999, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["ferret"], "goodFor": ["energy"], "ageRange": [0, 5], "activityLevels": ["medium", "high"] },
                { "id": 112, "name": "Adult Dog Bites", "description": "Bite-sized treats for dogs", "price": 999, "protein": "25", "fat": "10", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["training"], "ageRange": [0, 10], "activityLevels": ["medium", "high"] },
                { "id": 113, "name": "Adult Cat Bites", "description": "Bite-sized treats for cats", "price": 999, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["training"], "ageRange": [0, 15], "activityLevels": ["medium", "high"] },
                { "id": 114, "name": "Adult Rabbit Bites", "description": "Bite-sized treats for rabbits", "price": 999, "protein": "14", "fat": "2", "fiber": "25", "suitableFor": ["rabbit"], "goodFor": ["training"], "ageRange": [0, 12], "activityLevels": ["low", "medium"] },
                { "id": 115, "name": "Adult Guinea Pig Bites", "description": "Bite-sized treats for guinea pigs", "price": 999, "protein": "16", "fat": "3", "fiber": "22", "suitableFor": ["guinea pig"], "goodFor": ["training"], "ageRange": [0, 5], "activityLevels": ["low", "medium"] },
                { "id": 116, "name": "Adult Ferret Nibbles", "description": "High-protein nibbles for ferrets", "price": 999, "protein": "36", "fat": "20", "fiber": "3", "suitableFor": ["ferret"], "goodFor": ["energy"], "ageRange": [0, 5], "activityLevels": ["medium", "high"] },
                { "id": 117, "name": "Adult Dog Nibbles", "description": "Nibbles for dogs", "price": 999, "protein": "25", "fat": "10", "fiber": "5", "suitableFor": ["dog"], "goodFor": ["training"], "ageRange": [0, 10], "activityLevels": ["medium", "high"] },
                { "id": 118, "name": "Adult Cat Nibbles", "description": "Nibbles for cats", "price": 999, "protein": "30", "fat": "12", "fiber": "5", "suitableFor": ["cat"], "goodFor": ["training"], "ageRange": [0, 15], "activityLevels": ["medium", "high"] }
            ];

            let filteredFoods = foods.filter(food => {
                if (!food.suitableFor.includes(this.petType)) return false;
                if (this.age < food.ageRange[0] || this.age > food.ageRange[1]) return false;
                if (!food.activityLevels.includes(this.activityLevel)) return false;
                
                if (this.healthIssues && !food.goodFor.some(benefit => this.healthIssues.toLowerCase().includes(benefit))) {
                    return false;
                }

                return true;
            });

            filteredFoods.sort((a, b) => {
                let scoreA = 0;
                let scoreB = 0;

                scoreA += Math.abs((a.ageRange[0] + a.ageRange[1]) / 2 - this.age);
                scoreB += Math.abs((b.ageRange[0] + b.ageRange[1]) / 2 - this.age);

                scoreA -= a.activityLevels.indexOf(this.activityLevel) !== -1 ? 1 : 0;
                scoreB -= b.activityLevels.indexOf(this.activityLevel) !== -1 ? 1 : 0;

                if (this.healthIssues) {
                    scoreA -= a.goodFor.some(benefit => this.healthIssues.toLowerCase().includes(benefit)) ? 2 : 0;
                    scoreB -= b.goodFor.some(benefit => this.healthIssues.toLowerCase().includes(benefit)) ? 2 : 0;
                }

                return scoreA - scoreB;
            });

            return filteredFoods.slice(0, 3);
        },

        compareProducts() {
            const k = 2; // Number of neighbors to consider
            const features = ['protein', 'fat', 'fiber'];
            // Normalize the features
            const normalizedProducts = this.recommendations.map(product => {
                const normalizedFeatures = {};
                features.forEach(feature => {
                    const values = this.recommendations.map(p => parseFloat(p[feature]));
                    const min = Math.min(...values);
                    const max = Math.max(...values);
                    normalizedFeatures[feature] = (parseFloat(product[feature]) - min) / (max - min);
                });
                return { ...product, ...normalizedFeatures };
            });

            // Calculate distances and find nearest neighbors
            normalizedProducts.forEach(product => {
                const distances = normalizedProducts
                    .filter(p => p.id !== product.id)
                    .map(p => ({
                        id: p.id,
                        distance: Math.sqrt(
                            features.reduce((sum, feature) => 
                                sum + Math.pow(product[feature] - p[feature], 2), 0)
                        )
                    }))
                    .sort((a, b) => a.distance - b.distance)
                    .slice(0, k);

                product.similarProducts = distances.map(d => 
                    this.recommendations.find(p => p.id === d.id).name
                );
            });

            this.recommendations = normalizedProducts;
        },

        async getNearbyShops() {
            try {
                const position = await this.getUserLocation();
                this.userLocation = position;

                // Simulate nearby shops based on user location
                this.nearbyShops = [
                    { name: "Pet Paradise", distance: "0.5 km", address: "123 Main St, City", lat: position.coords.latitude + 0.01, lng: position.coords.longitude - 0.01 },
                    { name: "Furry Friends Store", distance: "1.2 km", address: "456 Oak Ave, City", lat: position.coords.latitude - 0.01, lng: position.coords.longitude + 0.01 },
                    { name: "Animal Nutrition Center", distance: "2.3 km", address: "789 Pine Rd, City", lat: position.coords.latitude + 0.02, lng: position.coords.longitude + 0.02 }
                ];
            } catch (error) {
                console.error("Error getting location:", error);
                alert("Unable to access your location. Please check your browser settings.");
            }
        },

        getUserLocation() {
            return new Promise((resolve, reject) => {
                if (!navigator.geolocation) {
                    reject(new Error("Geolocation is not supported by your browser"));
                } else {
                    navigator.geolocation.getCurrentPosition(resolve, reject);
                }
            });
        },

        initMap() { // {{ edit_3 }}
            if (this.map) {
                this.map.remove(); // Remove existing map instance if it exists
            }

            this.map = L.map('map').setView([this.userLocation.coords.latitude, this.userLocation.coords.longitude], 13);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(this.map);

            // Add marker for user location
            L.marker([this.userLocation.coords.latitude, this.userLocation.coords.longitude])
                .addTo(this.map)
                .bindPopup('Your Location')
                .openPopup();

            // Add markers for pet shops
            this.nearbyShops.forEach(shop => {
                L.marker([shop.lat, shop.lng])
                    .addTo(this.map)
                    .bindPopup(shop.name);
            });
        },

        generateNutritionChart() {
            const ctx = document.getElementById('nutritionChart').getContext('2d');
            
            const labels = this.recommendations.map(food => food.name);
            const proteinData = this.recommendations.map(food => parseFloat(food.protein));
            const fatData = this.recommendations.map(food => parseFloat(food.fat));
            const fiberData = this.recommendations.map(food => parseFloat(food.fiber));

            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [
                        {
                            label: 'Protein',
                            data: proteinData,
                            backgroundColor: 'rgba(255, 99, 132, 0.5)',
                            borderColor: 'rgb(255, 99, 132)',
                            borderWidth: 1
                        },
                        {
                            label: 'Fat',
                            data: fatData,
                            backgroundColor: 'rgba(54, 162, 235, 0.5)',
                            borderColor: 'rgb(54, 162, 235)',
                            borderWidth: 1
                        },
                        {
                            label: 'Fiber',
                            data: fiberData,
                            backgroundColor: 'rgba(75, 192, 192, 0.5)',
                            borderColor: 'rgb(75, 192, 192)',
                            borderWidth: 1
                        }
                    ]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Percentage'
                            }
                        }
                    }
                }
            });
        },

        generateNearbyShops() {
            // In a real application, this would use geolocation and an API to find nearby shops
            // For this example, we'll use dummy data
            this.nearbyShops = [
                { name: "Pet Paradise", distance: "0.5 km", address: "123 Main St, City" },
                { name: "Furry Friends Store", distance: "1.2 km", address: "456 Oak Ave, City" },
                { name: "Animal Nutrition Center", distance: "2.3 km", address: "789 Pine Rd, City" }
            ];
        }
    };
}