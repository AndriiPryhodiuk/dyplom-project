import { useState } from "react";
import { Link } from "react-router-dom";
import { allItems } from "../data/products";

export default function ProductGrid() {
    const itemsPerPage = 12; // 3 ряди × 4 колонки
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(allItems.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const visibleItems = allItems.slice(startIndex, startIndex + itemsPerPage);

    const handlePrev = () => {
        setCurrentPage((prev) => {
            const newPage = Math.max(prev - 1, 1);
            window.scrollTo(0, 0); // прокрутка вгору
            return newPage;
        });
    };

    const handleNext = () => {
        setCurrentPage((prev) => {
            const newPage = Math.min(prev + 1, totalPages);
            window.scrollTo(0, 0); // прокрутка вгору
            return newPage;
        });
    };

    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {visibleItems.map((item) => (
                    <Link
                        to={`/product/${item.id}`}
                        key={item.id}
                        className="block rounded-lg overflow-hidden" // прибрали тіні
                    >
                        <img
                            src={item.img}
                            alt={item.name}
                            className="w-full h-80 object-contain" // без прозорої рамки
                        />
                        <div className="p-4 text-center">
                            <h3 className="text-lg font-semibold">
                                {item.name}
                            </h3>
                            <p className="text-gray-600 font-medium">
                                {item.price} zł
                            </p>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Пагінація */}
            <div className="flex justify-center items-center mt-8 gap-4">
                <button
                    onClick={handlePrev}
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                >
                    Prev
                </button>
                <span>
                    {currentPage} / {totalPages}
                </span>
                <button
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
