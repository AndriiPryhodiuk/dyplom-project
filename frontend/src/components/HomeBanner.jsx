import heroSection from "../assets/heroSection.png";

export default function HeroSection() {
    return (
        <div className="relative w-full h-[600px] overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${heroSection})` }}
            />

            <div className="relative h-full flex flex-col justify-center items-start pl-[200px] z-10 max-w-[50%]">
                <h1 className="text-8xl font-bold mb-4 text-black ">
                    GritWear
                </h1>
                <p className="text-2xl text-black px-5">
                    Twój komfort na co dzień!
                </p>
            </div>

            <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 w-[514px] h-[327px] bg-[#E4E4E4] opacity-[0.67] blur-[50px] rounded-full" />
            <div className="absolute inset-0 bg-black/10" />
        </div>
    );
}
