import Header from "../components/Header";
import Footer from "../components/Footer";
import CatalogBanner from "../components/CatalogBanner";
import ProductGrid from "../components/ProductGrid";
export default function Catalog() {
    return (
        <>
            <Header />
            <CatalogBanner />
            <ProductGrid />
            <Footer />
        </>
    );
}
