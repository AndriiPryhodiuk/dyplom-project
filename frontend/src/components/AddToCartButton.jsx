export default function AddToCartButton({ product, selectedSize, quantity }) {
    const handleAddToCart = () => {
        if (!selectedSize) {
            alert("Proszę wybrać rozmiar!");
            return;
        }

        // Тут можна додати реальну логіку кошика
        console.log("Dodano do koszyka:", {
            productId: product.id,
            size: selectedSize,
            quantity,
        });
        alert(
            `Dodano do koszyka: ${product.name} (Rozmiar: ${selectedSize}, Ilość: ${quantity})`
        );
    };

    return (
        <button
            onClick={handleAddToCart}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
        >
            Dodaj do koszyka
        </button>
    );
}
