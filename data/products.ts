export interface Product {
    id: string;
    name: string;
    subName: string;
    price: string;
    description: string;
    folderPath: string; // Path to 3D sequence images
    themeColor: string;
    gradient: string;
    textColor: string;
    frameCount: number;
    features: string[];
    stats: { label: string; val: string }[];
    section1: { title: string; subtitle: string };
    section2: { title: string; subtitle: string };
    section3: { title: string; subtitle: string };
    section4: { title: string; subtitle: string };
    detailsSection: { title: string; description: string; imageAlt: string };
    freshnessSection: { title: string; description: string };
    buyNowSection: {
        price: string;
        unit: string;
        processingParams: string[];
        deliveryPromise: string;
        returnPolicy: string;
    };
}

export const products: Product[] = [
    {
        id: "orange",
        name: "ORANGE",
        subName: "HYDRATION EVOLVED.",
        price: "$29.99",
        description: "Zero Added Sugar - 10% Coconut Water - BCAAs",
        folderPath: "/images/orange",
        themeColor: "#FFA500",
        gradient: "linear-gradient(135deg, #FF8C00 0%, #FFA500 100%)",
        textColor: "#000000",
        frameCount: 146,
        features: ["250mg BCAAs", "B Vitamins", "Antioxidants"],
        stats: [{ label: "Sugar", val: "0g" }, { label: "Calories", val: "20" }, { label: "Cocoa Water", val: "10%" }],
        section1: { title: "PRIME ORANGE.", subtitle: "THE ULTIMATE REFUEL." },
        section2: { title: "BOLD FLAVOR.", subtitle: "A citrus explosion designed to quench your thirst instantly." },
        section3: { title: "RECOVERY FUEL.", subtitle: "Packed with BCAAs and Electrolytes to keep you in the game longer." },
        section4: { title: "DRINK PRIME.", subtitle: "" },
        detailsSection: {
            title: "Electrolyte Powerhouse",
            description: "Prime isn't just a drink; it's a lifestyle. Our Orange formula bridges the gap between great taste and function. With 834mg of electrolytes and a coconut water base, we provide hydration that hits different. No artificial colors, just pure performance.",
            imageAlt: "Prime Orange Bottle Detail"
        },
        freshnessSection: {
            title: "Functional Ingredients",
            description: "We stripped out the added sugar and caffeine to give you a hydration drink you can consume anytime. Whether you're in the gym, gaming, or just need a lift, the blend of B-Vitamins and antioxidants supports your immune system while you grind."
        },
        buyNowSection: {
            price: "$29.99",
            unit: "per 12-pack",
            processingParams: ["Gluten Free", "Caffeine Free", "Recyclable"],
            deliveryPromise: "Fast shipping. Gear up within 3-5 business days.",
            returnPolicy: "Damaged pack? We'll replace it. No sweat."
        }
    },
    {
        id: "blue-raspberry",
        name: "BLUE RASPBERRY",
        subName: "ICE COLD.",
        price: "$29.99",
        description: "Cooling Flavor - Maximum Hydration",
        folderPath: "/images/blue",
        themeColor: "#00DDFF",
        gradient: "linear-gradient(135deg, #00DDFF 0%, #0099CC 100%)",
        textColor: "#000000",
        frameCount: 171,
        features: ["Electrolytes", "Zinc", "Performance"],
        stats: [{ label: "Sugar", val: "0g" }, { label: "Calories", val: "20" }, { label: "Cocoa Water", val: "10%" }],
        section1: { title: "BLUE RASP.", subtitle: "ICE COLD." },
        section2: { title: "CLASSIC TASTE.", subtitle: "The fan-favorite flavor that started the revolution." },
        section3: { title: "NEXT LEVEL.", subtitle: "Formulated to help you reach your prime." },
        section4: { title: "DRINK PRIME.", subtitle: "" },
        detailsSection: {
            title: "The Icon",
            description: "Blue Raspberry is the gold standard of Prime. Bold, sweet, and incredibly refreshing. It features the same functional benefits—BCAAs for muscle recovery and antioxidants for health—wrapped in a flavor that never misses.",
            imageAlt: "Prime Blue Detail"
        },
        freshnessSection: {
            title: "Optimal Hydration",
            description: "Traditional sports drinks are loaded with sugar. Prime uses coconut water concentrate to provide a natural source of electrolytes, creating a smoother texture and better hydration absorption without the crash."
        },
        buyNowSection: {
            price: "$29.99",
            unit: "per 12-pack",
            processingParams: ["Soy Free", "Vegan Friendly", "Kosher"],
            deliveryPromise: "Fast shipping. Gear up within 3-5 business days.",
            returnPolicy: "Damaged pack? We'll replace it. No sweat."
        }
    }
];
