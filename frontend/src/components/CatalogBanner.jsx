import bannerCatalog from "../assets/bannerCatalog.jpg";

export default function CatalogBanner() {
    return (
        <section className="relative w-full h-56 md:h-30 bg-gray-900 flex items-center justify-center">
            <img
                src={bannerCatalog}
                alt="Catalog banner"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
            />
            <div className="relative text-center text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Katalog towarów
                </h1>
            </div>
        </section>
    );
}
