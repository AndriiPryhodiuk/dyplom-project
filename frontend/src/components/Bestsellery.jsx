import { useState, useEffect } from "react";
import pants1 from "../assets/pants1.jpg";
import tshirt1 from "../assets/tshirt1.jpg";
import shirt1 from "../assets/shirt1.jpg";
import pants2 from "../assets/pants2.jpg";
import shorts1 from "../assets/shorts1.jpg";
import hoodie from "../assets/hoodie.jpg";
import hoodie2 from "../assets/hoodie2.jpg";
import shirt2 from "../assets/shirt2.jpg";
import shorts2 from "../assets/shorts2.jpg";
import tshirt2 from "../assets/t-shirt1.jpg";

export default function Bestsellery() {
    const allItems = [
        { img: pants1, name: "Spodnie Classic", price: 129 },
        { img: tshirt1, name: "Koszulka Basic", price: 59 },
        { img: shirt1, name: "Koszula Slim", price: 149 },
        { img: pants2, name: "Spodnie Cargo", price: 139 },
        { img: shorts1, name: "Szorty Summer", price: 99 },
        { img: hoodie, name: "Bluza Hoodie", price: 179 },
        { img: hoodie2, name: "Bluza Zip", price: 189 },
        { img: shirt2, name: "Koszula Oxford", price: 159 },
        { img: shorts2, name: "Szorty Sport", price: 109 },
        { img: tshirt2, name: "Koszulka Graphic", price: 69 },
    ];

    const [startIndex, setStartIndex] = useState(0);
    const visibleCount = 5;

    const handlePrev = () => {
        setStartIndex((prev) => Math.max(prev - 1, 0));
    };

    const handleNext = () => {
        setStartIndex((prev) =>
            Math.min(prev + 1, allItems.length - visibleCount)
        );
    };

    const visibleItems = allItems.slice(startIndex, startIndex + visibleCount);

    useEffect(() => {
        const link = document.createElement("link");
        link.href =
            "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200";
        link.rel = "stylesheet";
        document.head.appendChild(link);
        return () => document.head.removeChild(link);
    }, []);

    return (
        <section className="px-4 md:px-8 py-12 w-full relative">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold px-3">Bestsellery</h3>
                <button className="bg-black text-white px-5 py-2 rounded-full">
                    DO KATALOGU
                </button>
            </div>

            <div className="relative w-full">
                <button
                    onClick={handlePrev}
                    className="absolute -left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-6xl text-black z-10"
                >
                    chevron_left
                </button>
                <button
                    onClick={handleNext}
                    className="absolute -right-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-6xl text-black z-10"
                >
                    chevron_right
                </button>

                <div className="grid grid-cols-5 gap-6 w-full">
                    {visibleItems.map((item, i) => (
                        <div
                            key={i}
                            className="w-full flex flex-col items-center"
                        >
                            <div className="w-full h-72 md:h-80 flex-shrink-0 relative">
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="absolute inset-0 w-full h-full object-contain rounded-md"
                                />
                            </div>
                            <h4 className="mt-2 text-center font-medium">
                                {item.name}
                            </h4>
                            <p className="text-center font-bold">
                                {item.price} zł
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
