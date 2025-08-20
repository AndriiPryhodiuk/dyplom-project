import { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ додано
import { allItems } from "../data/products";

export default function Bestsellery() {
    const [startIndex, setStartIndex] = useState(0);
    const visibleCount = 5;

    const handlePrev = () => setStartIndex((prev) => Math.max(prev - 1, 0));
    const handleNext = () =>
        setStartIndex((prev) =>
            Math.min(prev + 1, allItems.length - visibleCount)
        );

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
                <Link
                    to="/catalog"
                    className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition"
                >
                    DO KATALOGU
                </Link>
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
                    {visibleItems.map((item) => (
                        <Link
                            to={`/product/${item.id}`}
                            key={item.id}
                            className="w-full flex flex-col items-center hover:shadow-lg transition rounded-lg p-2"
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
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
