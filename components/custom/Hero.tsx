import Image from "next/image";
import Link from "next/link";
const Hero = () => {
    return (
        <section className="w-full bg-[#cad3ff]">
            <div className="mx-auto grid min-h-[440px] max-w-7xl grid-cols-1 items-center px-6 py-12 md:grid-cols-2 md:px-10 lg:px-16">
                <div className="relative z-10 flex flex-col items-start">
                    <h1 className="max-w-xl text-4xl font-bold leading-tight text-blue-800 sm:text-5xl lg:text-6xl">
                        Craft Magical
                        <br />
                        Stories for kids
                        <br />
                        in Minutes
                    </h1>
                    <Link href="/create-story">
                        <button
                            type="button"
                            className="mt-7 rounded-lg border-2 border-slate-950 bg-pink-200 px-8 py-3 text-base font-semibold text-slate-950 shadow-[3px_3px_0_#0f172a] transition-transform hover:-translate-y-0.5"
                        >
                            Create Story
                        </button>
                    </Link>
                </div>

                <div className="mt-8 flex justify-center md:mt-0 md:justify-end">
                    <Image
                        src="/hero-story-transparent.png"
                        alt="Children and a dragon story illustration"
                        width={717}
                        height={552}
                        priority
                        className="h-auto w-full max-w-[520px] object-contain"
                        sizes="(max-width: 768px) 100vw, 520px"
                    />
                </div>
            </div>
        </section>
    )
}

export default Hero