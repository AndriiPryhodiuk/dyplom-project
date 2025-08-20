export default function SizeSelector({ sizes, selectedSize, setSelectedSize }) {
    return (
        <div className="mb-6">
            <h3 className="font-semibold mb-2">Dostępne rozmiary:</h3>
            <div className="flex gap-2">
                {sizes.map((size) => (
                    <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`border px-4 py-2 rounded transition ${
                            selectedSize === size
                                ? "bg-black text-white"
                                : "hover:bg-gray-200"
                        }`}
                    >
                        {size}
                    </button>
                ))}
            </div>
        </div>
    );
}
