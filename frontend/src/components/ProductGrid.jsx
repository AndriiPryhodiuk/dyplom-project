import { allItems } from "../data/products";
import { useState } from "react";

export default function ProductGrid() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;
    const totalPages = Math.ceil(allItems.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = allItems.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {currentItems.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white transition-shadow duration-300"
                    >
                        <img
                            src={item.img}
                            alt={item.name}
                            className="w-full h-80 object-contain"
                        />
                        <div className="p-4 text-center">
                            <h3 className="text-lg font-semibold">
                                {item.name}
                            </h3>
                            <p className="text-gray-600 font-medium">
                                {item.price} zł
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center mt-8 space-x-4">
                {[...Array(totalPages)].map((_, index) => (
                    <button
                        key={index}
                        className={`px-4 py-2 border rounded ${
                            currentPage === index + 1
                                ? "bg-gray-800 text-white"
                                : "bg-white text-gray-800 hover:bg-gray-200"
                        }`}
                        onClick={() => setCurrentPage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}
            </div>
        </div>
    );
}
