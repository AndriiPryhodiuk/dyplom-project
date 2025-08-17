import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function Header() {
    const [active, setActive] = useState("");

    return (
        <header className="bg-white shadow-md w-full sticky top-0 z-50">
            <div className="w-full px-7 py-3 flex items-center">
                <div className="text-3xl font-black">GritWear</div>

                <div className="ml-auto text-[19px] flex items-center space-x-8">
                    <nav className="space-x-6">
                        {["Shop", "About", "Contact"].map((item) => (
                            <a
                                key={item}
                                href={`/${item.toLowerCase()}`}
                                className={`text-gray-700 ${
                                    active === item
                                        ? "font-black"
                                        : "font-normal"
                                } hover:font-black transition-all duration-200`}
                                onClick={() => setActive(item)}
                            >
                                {item}
                            </a>
                        ))}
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
