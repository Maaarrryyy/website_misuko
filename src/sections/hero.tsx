export const Hero = () => {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 spacing-safe-x">
            <div>
            <h1 className="text-display-hero"
            >We design healthy, creative and trendy drinks</h1>

            <p>
                We offer a complete service, from recipe research and development, packaging design to day-to-day production management. Keep your focus on marketing and brand image, we take care of the rest!
            </p>
                <button>
                    Get in touch
                </button>
            </div>

            <div>
                <img src="/src/assets/Misuko_Juices20_300x.avif" 
                className="h-full w-full object-cover bg-center"
                alt="" />
            </div>
        </section>
    );
};
