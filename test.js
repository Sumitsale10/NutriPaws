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
        map: null, // {{ edit_1 }}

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
                // Dog Foods
                { 
                    id: 1, name: "Premium Holistic Blend", description: "Balanced nutrition for overall health and vitality", 
                    price: 2999, protein: "26", fat: "15", fiber: "4",
                    suitableFor: ['dog'], goodFor: ['allergies', 'sensitive stomach'], ageRange: [0, 10], activityLevels: ['low', 'medium', 'high']
                },
                { 
                    id: 2, name: "Grain-Free Performance Formula", description: "High-protein, grain-free diet for active dogs", 
                    price: 3499, protein: "32", fat: "18", fiber: "3",
                    suitableFor: ['dog'], goodFor: ['high energy', 'muscle maintenance'], ageRange: [1, 7], activityLevels: ['medium', 'high']
                },
                { 
                    id: 3, name: "Senior Vitality Blend", description: "Specially formulated for the needs of older dogs", 
                    price: 3199, protein: "24", fat: "12", fiber: "5",
                    suitableFor: ['dog'], goodFor: ['joint health', 'digestive health'], ageRange: [7, 20], activityLevels: ['low', 'medium']
                },
                { 
                    id: 4, name: "Puppy Growth Support", description: "Nutrient-rich formula for growing puppies", 
                    price: 3299, protein: "30", fat: "20", fiber: "3",
                    suitableFor: ['dog'], goodFor: ['growth', 'brain development'], ageRange: [0, 2], activityLevels: ['medium', 'high']
                },
                { 
                    id: 5, name: "Weight Management Canine", description: "Low-calorie option to help maintain a healthy weight for dogs", 
                    price: 2899, protein: "28", fat: "9", fiber: "6",
                    suitableFor: ['dog'], goodFor: ['weight control', 'diabetes management'], ageRange: [1, 15], activityLevels: ['low', 'medium']
                },
                
                // Cat Foods
                { 
                    id: 6, name: "Feline Indoor Formula", description: "Tailored nutrition for indoor cats", 
                    price: 2799, protein: "32", fat: "14", fiber: "5",
                    suitableFor: ['cat'], goodFor: ['hairball control', 'weight management'], ageRange: [1, 15], activityLevels: ['low', 'medium']
                },
                { 
                    id: 7, name: "Kitten Development Blend", description: "Nutrient-dense formula for growing kittens", 
                    price: 3099, protein: "34", fat: "20", fiber: "3",
                    suitableFor: ['cat'], goodFor: ['growth', 'immune support'], ageRange: [0, 1], activityLevels: ['medium', 'high']
                },
                { 
                    id: 8, name: "Senior Feline Care", description: "Easy-to-digest formula for older cats", 
                    price: 3199, protein: "28", fat: "15", fiber: "4",
                    suitableFor: ['cat'], goodFor: ['joint health', 'kidney support'], ageRange: [7, 20], activityLevels: ['low', 'medium']
                },
                { 
                    id: 9, name: "Active Cat Nutrition", description: "High-energy formula for active cats", 
                    price: 3299, protein: "36", fat: "20", fiber: "3",
                    suitableFor: ['cat'], goodFor: ['muscle maintenance', 'energy'], ageRange: [1, 10], activityLevels: ['medium', 'high']
                },
                { 
                    id: 10, name: "Sensitive Stomach Feline", description: "Gentle formula for cats with digestive sensitivities", 
                    price: 3399, protein: "30", fat: "18", fiber: "4",
                    suitableFor: ['cat'], goodFor: ['digestive health', 'food sensitivities'], ageRange: [1, 15], activityLevels: ['low', 'medium', 'high']
                },

                // Rabbit Foods
                { 
                    id: 11, name: "Rabbit Delight", description: "Balanced nutrition for pet rabbits", 
                    price: 1999, protein: "14", fat: "2", fiber: "25",
                    suitableFor: ['rabbit'], goodFor: ['dental health', 'digestive health'], ageRange: [0, 12], activityLevels: ['low', 'medium']
                },
                { 
                    id: 12, name: "Junior Rabbit Blend", description: "Nutrient-rich food for young rabbits", 
                    price: 2199, protein: "16", fat: "3", fiber: "22",
                    suitableFor: ['rabbit'], goodFor: ['growth', 'dental health'], ageRange: [0, 1], activityLevels: ['medium', 'high']
                },
                { 
                    id: 13, name: "Senior Rabbit Care", description: "Easy-to-digest formula for older rabbits", 
                    price: 2299, protein: "12", fat: "2", fiber: "27",
                    suitableFor: ['rabbit'], goodFor: ['joint health', 'weight management'], ageRange: [6, 12], activityLevels: ['low', 'medium']
                },

                // Bird Foods
                { 
                    id: 14, name: "Parrot Paradise Blend", description: "Nutrient-rich mix for parrots and large birds", 
                    price: 2499, protein: "15", fat: "6", fiber: "10",
                    suitableFor: ['parrot', 'bird'], goodFor: ['feather health', 'beak strength'], ageRange: [1, 50], activityLevels: ['medium', 'high']
                },
                { 
                    id: 15, name: "Canary Seed Mix", description: "Balanced seed mix for canaries and small birds", 
                    price: 1799, protein: "12", fat: "4", fiber: "8",
                    suitableFor: ['bird'], goodFor: ['singing health', 'plumage'], ageRange: [0, 10], activityLevels: ['low', 'medium']
                },
                { 
                    id: 16, name: "Tropical Bird Feast", description: "Colorful and nutritious mix for tropical birds", 
                    price: 2699, protein: "14", fat: "7", fiber: "9",
                    suitableFor: ['parrot', 'bird'], goodFor: ['immune support', 'vibrant feathers'], ageRange: [1, 30], activityLevels: ['medium', 'high']
                },

                // Hamster Foods
                { 
                    id: 17, name: "Hamster Harmony Mix", description: "Complete diet for happy hamsters", 
                    price: 999, protein: "16", fat: "7", fiber: "10",
                    suitableFor: ['hamster'], goodFor: ['dental health', 'foraging behavior'], ageRange: [0, 3], activityLevels: ['medium', 'high']
                },
                { 
                    id: 18, name: "Dwarf Hamster Delight", description: "Specially formulated for dwarf hamster species", 
                    price: 1099, protein: "18", fat: "6", fiber: "12",
                    suitableFor: ['hamster'], goodFor: ['energy', 'coat health'], ageRange: [0, 3], activityLevels: ['high']
                },
                { 
                    id: 19, name: "Senior Hamster Blend", description: "Gentle nutrition for older hamsters", 
                    price: 1199, protein: "14", fat: "5", fiber: "14",
                    suitableFor: ['hamster'], goodFor: ['weight management', 'easy digestion'], ageRange: [2, 3], activityLevels: ['low', 'medium']
                }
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