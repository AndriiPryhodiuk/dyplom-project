import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function Header() {
    const [active, setActive] = useState("");
    const location = useLocation();

    useState(() => {
        if (location.pathname === "/") setActive("Home");
        else if (location.pathname === "/catalog") setActive("Katalog");
        else setActive("");
    }, [location]);

    return (
        <header className="bg-white shadow-md w-full sticky top-0 z-50">
            <div className="w-full px-7 py-3 flex items-center">
                <div className="text-3xl font-black">GritWear</div>

                <div className="ml-auto text-[19px] flex items-center space-x-8">
                    <nav className="space-x-6">
                        <Link
                            to="/"
                            className={`text-gray-700 ${
                                active === "Home" ? "font-black" : "font-normal"
                            } hover:font-black transition-all duration-200`}
                        >
                            Home
                        </Link>

                        <Link
                            to="/catalog"
                            className={`text-gray-700 ${
                                active === "Katalog"
                                    ? "font-black"
                                    : "font-normal"
                            } hover:font-black transition-all duration-200`}
                        >
                            Katalog
                        </Link>

                        <Link
                            to="/about"
                            className={`text-gray-700 hover:font-black transition-all duration-200`}
                        >
                            O nas
                        </Link>

                        <Link
                            to="/contact"
                            className={`text-gray-700 hover:font-black transition-all duration-200`}
                        >
                            Kontakt
                        </Link>
                    </nav>

                    <div className="flex space-x-4 text-3xl">
                        <button>
                            <SearchIcon />
                        </button>
                        <button>
                            <FavoriteIcon />
                        </button>
                        <button>
                            <ShoppingCartIcon />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
