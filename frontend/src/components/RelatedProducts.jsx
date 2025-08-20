import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { allItems } from "../data/products";

export default function RelatedProducts({ product }) {
    const [relatedProducts, setRelatedProducts] = useState([]);

    useEffect(() => {
        const filtered = allItems.filter(
            (item) =>
                item.category === product.category && item.id !== product.id
        );
        setRelatedProducts(filtered);
    }, [product]);

    if (relatedProducts.length === 0) return null;

    return (
        <section className="max-w-7xl mx-auto px-6 py-12">
            <h2 className="text-2xl font-bold mb-6">Podobne produkty</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {relatedProducts.slice(0, 4).map((item) => (
                    <Link
                        to={`/product/${item.id}`}
                        key={item.id}
                        className="w-full flex flex-col items-center transition rounded-lg p-4"
                    >
                        <div className="w-full h-72 md:h-80 flex-shrink-0 relative">
                            <img
                                src={item.img}
                                alt={item.name}
                                className="absolute inset-0 w-full h-full object-contain"
                            />
                        </div>
                        <h3 className="mt-2 text-center font-medium">
                            {item.name}
                        </h3>
                        <p className="text-center text-gray-600 font-bold">
                            {item.price} zł
                        </p>
                    </Link>
                ))}
            </div>
        </section>
    );
}
