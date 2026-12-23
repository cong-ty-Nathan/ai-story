import Image from "next/image";
import Link from "next/link";
const Hero = () => {
    return (
        <section className="w-full bg-gradient-to-br from-[#f8eff3] via-[#f3effa] to-[#edf4ef]">
            <div className="mx-auto grid min-h-[440px] max-w-7xl grid-cols-1 items-center px-6 py-12 md:grid-cols-2 md:px-10 lg:px-16">
                <div className="relative z-10 flex flex-col items-start">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                        A little magic, made personal
                    </p>
                    <h1 className="max-w-xl text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                        Craft Magical
                        <br />
                        Stories for kids
                        <br />
                        in Minutes
                    </h1>
                    <Link href="/create-story">
                        <button
                            type="button"
                            className="mt-7 rounded-xl bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90"
                        >
                            Create Story
                        </button>
                    </Link>
                </div>

                <div className="mt-8 flex justify-center md:mt-0 md:justify-end">
                    <Image
                        src="/story-hero.svg"
                        alt="A child reading a storybook with a friendly dragon"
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