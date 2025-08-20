import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { allItems } from "../data/products";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CatalogBanner from "../components/CatalogBanner";
import RelatedProducts from "../components/RelatedProducts";
import SizeSelector from "../components/SizeSelector";
import QuantitySelector from "../components/QuantitySelector";
import AddToCartButton from "../components/AddToCartButton";

export default function ProductPage() {
    const { id } = useParams();
    const product = allItems.find((item) => item.id === parseInt(id));

    const [selectedSize, setSelectedSize] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        setSelectedSize(null);
        setQuantity(1);
        window.scrollTo(0, 0);
    }, [product.id]);

    if (!product) {
        return (
            <>
                <Header />
                <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                    <h2 className="text-2xl font-bold">Product not found</h2>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <CatalogBanner />
            <main className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="flex justify-center">
                    <img
                        src={product.img}
                        alt={product.name}
                        className="w-full h-[500px] object-contain"
                    />
                </div>

                <div className="flex flex-col justify-center">
                    <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                    <p className="text-gray-600 mb-6">{product.description}</p>
                    <p className="text-2xl font-semibold mb-6">
                        {product.price} zł
                    </p>

                    <SizeSelector
                        sizes={product.sizes}
                        selectedSize={selectedSize}
                        setSelectedSize={setSelectedSize}
                    />

                    <QuantitySelector
                        quantity={quantity}
                        setQuantity={setQuantity}
                    />

                    <AddToCartButton
                        product={product}
                        selectedSize={selectedSize}
                        quantity={quantity}
                    />
                </div>
            </main>

            <RelatedProducts product={product} />

            <Footer />
        </>
    );
}
