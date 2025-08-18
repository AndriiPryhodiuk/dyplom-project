import Header from "../components/Header";
import HeroSection from "../components/HomeBanner";
import Bestsellers from "../components/Bestsellers";
import Footer from "../components/Footer";

export default function HomePage() {
    return (
        <>
            <Header />
            <HeroSection />
            <Bestsellers />
            <Footer />
        </>
    );
}
