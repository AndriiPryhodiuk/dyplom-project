import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-black text-white px-8 py-6 flex justify-between items-center">
            <h2 className="text-xl font-bold">GritWear</h2>

            <span className="text-white text-lg font-medium">
                Dyplom Project
            </span>

            <div className="flex gap-6 text-xl">
                <a href="#" className="hover:text-gray-400">
                    <FaFacebookF />
                </a>
                <a href="#" className="hover:text-gray-400">
                    <FaInstagram />
                </a>
                <a href="#" className="hover:text-gray-400">
                    <FaTwitter />
                </a>
                <a href="#" className="hover:text-gray-400">
                    <FaLinkedinIn />
                </a>
            </div>
        </footer>
    );
}
