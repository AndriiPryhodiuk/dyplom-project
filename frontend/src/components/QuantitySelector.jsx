export default function QuantitySelector({ quantity, setQuantity }) {
    return (
        <div className="mb-6 flex items-center gap-4">
            <h3 className="font-semibold">Ilość:</h3>
            <button
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="border px-3 py-1 rounded"
            >
                -
            </button>
            <span className="px-2">{quantity}</span>
            <button
                onClick={() => setQuantity((prev) => prev + 1)}
                className="border px-3 py-1 rounded"
            >
                +
            </button>
        </div>
    );
}
