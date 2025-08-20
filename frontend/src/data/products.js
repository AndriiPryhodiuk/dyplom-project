import fullset from "../assets/fullset.jpg";
import fullset1 from "../assets/fullset1.jpg";
import fullset3 from "../assets/fullset3.jpg";

import hoodie from "../assets/hoodie.jpg";
import hoodie2 from "../assets/hoodie2.jpg";
import hoodie3 from "../assets/hoodie3.jpg";
import hoodie4 from "../assets/hoodie4.jpg";
import hoodie5 from "../assets/hoodie5.jpg";

import pants1 from "../assets/pants1.jpg";
import pants2 from "../assets/pants2.jpg";
import pants3 from "../assets/pants3.jpg";
import pants4 from "../assets/pants4.jpg";
import pants5 from "../assets/pants5.jpg";
import pants6 from "../assets/pants6.jpg";
import pants7 from "../assets/pants7.jpg";

import shirt1 from "../assets/shirt1.jpg";
import shirt2 from "../assets/shirt2.jpg";

import shorts1 from "../assets/shorts1.jpg";
import shorts2 from "../assets/shorts2.jpg";

import tshirt1 from "../assets/tshirt1.jpg";
import tshirt2 from "../assets/tshirt2.jpg";
import tshirt3 from "../assets/tshirt3.jpg";
import tshirt4 from "../assets/tshirt4.jpg";
import tshirt5 from "../assets/tshirt5.jpg";

export const allItems = [
    // Fullsets
    {
        id: 1,
        img: fullset,
        name: "Zestaw Streetwear",
        price: 299,
        description: "Kompletny zestaw w miejskim stylu.",
        sizes: ["S", "M", "L", "XL"],
        category: "fullset",
    },
    {
        id: 2,
        img: fullset1,
        name: "Zestaw Casual",
        price: 319,
        description: "Codzienny zestaw idealny na spotkania.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        category: "fullset",
    },
    {
        id: 3,
        img: fullset3,
        name: "Zestaw Premium",
        price: 349,
        description: "Luksusowy zestaw z wysokiej jakości materiałów.",
        sizes: ["M", "L", "XL"],
        category: "fullset",
    },

    // Hoodies
    {
        id: 4,
        img: hoodie,
        name: "Bluza Hoodie",
        price: 179,
        description: "Miękka bluza z kapturem.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        category: "hoodie",
    },
    {
        id: 5,
        img: hoodie2,
        name: "Bluza Zip",
        price: 189,
        description: "Rozpinana bluza z kieszeniami.",
        sizes: ["M", "L", "XL"],
        category: "hoodie",
    },
    {
        id: 6,
        img: hoodie3,
        name: "Bluza Oversize",
        price: 199,
        description: "Luźny fason oversize dla wygody.",
        sizes: ["S", "M", "L", "XL"],
        category: "hoodie",
    },
    {
        id: 7,
        img: hoodie4,
        name: "Bluza Sport",
        price: 169,
        description: "Lekka bluza sportowa.",
        sizes: ["M", "L", "XL", "XXL"],
        category: "hoodie",
    },
    {
        id: 8,
        img: hoodie5,
        name: "Bluza Classic",
        price: 159,
        description: "Prosty, klasyczny design.",
        sizes: ["S", "M", "L", "XL"],
        category: "hoodie",
    },

    // Pants
    {
        id: 9,
        img: pants1,
        name: "Spodnie Classic",
        price: 129,
        description: "Uniwersalne spodnie o prostym kroju.",
        sizes: ["M", "L", "XL"],
        category: "pants",
    },
    {
        id: 10,
        img: pants2,
        name: "Spodnie Cargo",
        price: 139,
        description: "Praktyczne spodnie z kieszeniami cargo.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        category: "pants",
    },
    {
        id: 11,
        img: pants3,
        name: "Spodnie Slim",
        price: 149,
        description: "Dopasowane spodnie slim fit.",
        sizes: ["S", "M", "L", "XL"],
        category: "pants",
    },
    {
        id: 12,
        img: pants4,
        name: "Spodnie Baggy",
        price: 159,
        description: "Luźny fason baggy.",
        sizes: ["M", "L", "XL"],
        category: "pants",
    },
    {
        id: 13,
        img: pants5,
        name: "Spodnie Denim",
        price: 169,
        description: "Klasyczne jeansy z nowoczesnym krojem.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        category: "pants",
    },
    {
        id: 14,
        img: pants6,
        name: "Spodnie Jogger",
        price: 139,
        description: "Sportowe joggery z elastycznym pasem.",
        sizes: ["S", "M", "L", "XL"],
        category: "pants",
    },
    {
        id: 15,
        img: pants7,
        name: "Spodnie Urban Fit",
        price: 179,
        description: "Nowoczesny krój urban fit.",
        sizes: ["M", "L", "XL", "XXL"],
        category: "pants",
    },

    // Shirts
    {
        id: 16,
        img: shirt1,
        name: "Koszula Slim",
        price: 149,
        description: "Elegancka koszula slim fit.",
        sizes: ["S", "M", "L", "XL"],
        category: "shirt",
    },
    {
        id: 17,
        img: shirt2,
        name: "Koszula Oxford",
        price: 159,
        description: "Koszula z tkaniny Oxford.",
        sizes: ["M", "L", "XL", "XXL"],
        category: "shirt",
    },

    // Shorts
    {
        id: 18,
        img: shorts1,
        name: "Szorty Summer",
        price: 99,
        description: "Lekkie i przewiewne szorty.",
        sizes: ["S", "M", "L", "XL"],
        category: "shorts",
    },
    {
        id: 19,
        img: shorts2,
        name: "Szorty Sport",
        price: 109,
        description: "Sportowe szorty stworzone do aktywności.",
        sizes: ["M", "L", "XL"],
        category: "shorts",
    },

    // T-Shirts
    {
        id: 20,
        img: tshirt1,
        name: "Koszulka Basic",
        price: 59,
        description: "Bawełniana koszulka basic.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        category: "tshirt",
    },
    {
        id: 21,
        img: tshirt2,
        name: "Koszulka Graphic",
        price: 69,
        description: "Koszulka z nadrukiem.",
        sizes: ["S", "M", "L", "XL"],
        category: "tshirt",
    },
    {
        id: 22,
        img: tshirt3,
        name: "Koszulka Street",
        price: 79,
        description: "Koszulka inspirowana modą uliczną.",
        sizes: ["M", "L", "XL"],
        category: "tshirt",
    },
    {
        id: 23,
        img: tshirt4,
        name: "Koszulka Premium",
        price: 89,
        description: "Koszulka z wysokogatunkowej bawełny premium.",
        sizes: ["S", "M", "L", "XL"],
        category: "tshirt",
    },
    {
        id: 24,
        img: tshirt5,
        name: "Koszulka Classic Fit",
        price: 75,
        description: "Koszulka o klasycznym kroju.",
        sizes: ["M", "L", "XL", "XXL"],
        category: "tshirt",
    },
];
