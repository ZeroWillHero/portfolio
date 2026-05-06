import Image from "next/image";
import { Bebas_Neue } from "next/font/google";
import { NavBar } from "@/app/components/NavBar";
import GsapReveal from "@/app/components/GsapReveal";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

export default function Home() {
  return (
    <main className={`p-2 min-h-screen bg-linear-to-br from-black via-zinc-900 to-zinc-700 text-white animate-page-fade-in`}>
      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-end overflow-hidden px-4">
        <h1
          className={`${bebasNeue.className} absolute pointer-events-none left-0 top-[46%] z-20 w-max -translate-y-1/2 translate-x-[-18%] origin-center whitespace-nowrap text-left font-normal leading-none text-orange-500 -rotate-90 text-[clamp(3rem,14vw,10rem)] sm:top-[44%] sm:translate-x-[-12%] sm:text-[clamp(4rem,12vw,14rem)] md:left-auto md:top-[10%] md:w-full md:translate-x-0 md:translate-y-0 md:rotate-0 md:text-center md:text-[18rem] lg:z-0 lg:text-[22rem] animate-float-slow reveal dissolve`}
        >
          Chameera
        </h1>

        <h1
          className={`${bebasNeue.className} absolute pointer-events-none top-[58%] z-20 w-full text-center text-[5rem] font-normal text-white sm:text-[7rem] md:text-[8rem] lg:text-[9rem] animate-float-slower reveal dissolve`}
        >
          Sandakelum
        </h1>

        <p className="absolute top-[73%] md:top-[80%] z-30 w-[38%] text-center text-sm md:text-md reveal dissolve" style={{ transitionDelay: '160ms' }}>
          Hi, I am{" "}
          <span className="text-orange-400">Chameera Sandakelum.</span>
          <br />
          Undergraduate student from Uva Wellassa University.
          <br />
          With 2 years of experience in backend development and mobile app
          development, I build modern applications.
        </p>

        <NavBar />

        <Image
          src="/Chameera.png"
          alt="Chameera"
          width={768}
          height={1024}
          priority
          className="z-0 h-[72vh] w-auto max-w-[95vw] self-center object-contain object-center sm:h-[76vh] md:h-[80vh] image-zoom reveal dissolve"
          style={{ transitionDelay: '220ms' }}
        />
        <GsapReveal />
      </section>

      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-end overflow-hidden px-4">

      </section>
    </main>
  );
}
