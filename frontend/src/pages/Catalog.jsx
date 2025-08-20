import Header from "../components/Header";
import Footer from "../components/Footer";
import CatalogBanner from "../components/CatalogBanner";
import ProductGrid from "../components/ProductGrid";

export default function Catalog() {
    return (
        <>
            <Header />
            <CatalogBanner />
            <main className="max-w-7xl mx-auto px-6 py-12">
                <ProductGrid />
            </main>
            <Footer />
        </>
    );
}
