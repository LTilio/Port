import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { EmblaCarousel } from "../components/ui/EmblaCarousel";

import background from "../assets/img/blob.svg";

export const Home = () => {
  return (
    <>
      <div id="home" className="w-full">
        <div className="flex flex-col justify-end text-stone-700">
          <span className="font-bold text-3xl">Sou Leandro Tilio,</span>{" "}
          <span className="text-md font-medium mb-5">Analista Desenvolvedor Jr.</span>
          {/* <span className="text-lg font-medium mb-5">Desenvolvedor FullStack</span> */}
          {/* <span className="text-lg font-medium mb-5"><small>Analista Desenvolvedor Jr.</small></span> */}
        </div>
      </div>
      <section className="overflow-hidden w-full pb-10">
        <img
          src={background}
          alt="background"
          className="absolute flex justify-center items-center justify-self-end
              w-[400px]
              h-auto
              top-50
              blur-[110px]
              pointer-events-none select-none animate-fadeIn"
        />
        <div className="relative overflow-hidden">
          <div className="w-full py-3 md:px-25 animate-fadeIn">
            <div className="min-w-full flex justify-start items-center">
              <h1 className="text-stone-800 font-bold text-5xl md:text-7xl tracking-tight">Transformando ideias</h1>
            </div>
            <div className="min-w-full h-auto flex justify-end items-center mb-5 md:mb-15 text-right">
              <div className="relative inline-block">
                <h1 className="hidden md:block px-3 absolute left-[3px] top-[2px] text-stone-200 blur-[2px] font-bold text-4xl md:text-5xl tracking-tight whitespace-nowrap">
                  em aplicações reais
                </h1>
                <h1 className="px-3 relative text-stone-700 title-stroke font-bold text-4xl md:text-5xl tracking-tight whitespace-nowrap">
                  em aplicações reais
                </h1>
              </div>
            </div>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="text-stone-700">
              <p className="mt-4 text-base md:text-lg leading-relaxed max-w-xl font-normal">
                Da manutenção de sistemas legados <b>(PHP e Oracle)</b> ao desenvolvimento de novas aplicações com{" "}
                <b>React, Next.js e NestJS</b>, atuando também com APIs, <b>PostgreSQL</b>, deploy e sustentação em
                produção. Explorando <b>Svelte</b> para aplicar em projetos futuros.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 text-stone-50 px-5 py-2.5 text-sm font-medium hover:bg-stone-800 transition"
                >
                  Ver projetos <FiArrowUpRight />
                </a>
                <a
                  href="https://www.linkedin.com/in/leandro-tilio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-400/70 bg-white/40 text-stone-900 px-5 py-2.5 text-sm font-medium hover:bg-white/70 transition"
                >
                  LinkedIn <FiArrowUpRight />
                </a>
                <a
                  href="https://github.com/LTilio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-400/70 bg-white/40 text-stone-900 px-5 py-2.5 text-sm font-medium hover:bg-white/70 transition"
                >
                  GitHub <FiArrowUpRight />
                </a>
              </div>
              {/* <div className="mt-6 flex flex-wrap gap-2 text-xs text-stone-700">
              {["React", "Vite", "Tailwind", "Node", "NestJS", "PostgreSQL", "Docker"].map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-white/70 border border-stone-300/60">
                  {t}
                </span>
              ))}
            </div> */}
            </div>

            {/* <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white/80 shadow-[0_12px_35px_-25px_rgba(0,0,0,0.45)] px-4 py-3 backdrop-blur">
              <p className="text-xs font-medium text-stone-900">Foco atual</p>
              <p className="text-sm text-stone-700">Full‑stack • APIs • Integrações</p>
            </div>

            <div className="absolute -top-4 -right-4 rounded-2xl bg-white/80 shadow-[0_12px_35px_-25px_rgba(0,0,0,0.45)] px-4 py-3 backdrop-blur">
              <p className="text-xs font-medium text-stone-900">Stack</p>
              <p className="text-sm text-stone-700">React • NestJS • PostgreSQL</p>
            </div> */}
            <ul className="mt-6 grid gap-3 text-sm md:text-base">
              <li className="flex items-start gap-2">
                <FiCheck className="mt-1 shrink-0 text-stone-900" />
                <span>APIs REST e integrações com foco em clareza, segurança e manutenção</span>
              </li>
              <li className="flex items-start gap-2">
                <FiCheck className="mt-1 shrink-0 text-stone-900" />
                <span>UI responsiva com boa hierarquia visual, performance e UX</span>
              </li>
              <li className="flex items-start gap-2">
                <FiCheck className="mt-1 shrink-0 text-stone-900" />
                <span>PostgreSQL, Docker e noções de observabilidade no dia a dia</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <div id="projects" className="flex flex-col pt-5 justify-end text-stone-700">
        <span className="font-bold text-3xl">Projetos</span>{" "}
      </div>
      <div id="projects" className="w-[95%] flex justify-center items-center m-auto overflow-hidden">
        <EmblaCarousel
          projects={[
            {
              title: "Projeto 1",
              description: "Lorem ipsum dolor sit amet consectetur adipisicing elit",
              tags: ["React", "Node.js"],
              href: "#",
            },
            {
              title: "Projeto 2",
              description:
                "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam aperiam laborum quibusdam est et eaque consectetur totam neque, debitis animi incidunt, ipsum id officiis excepturi libero eius ab nostrum doloremque? Amet quam ducimus eligendi illo obcaecati illum consequatur vitae maxime minima magni, exercitationem aspernatur, sed, mollitia aperiam dolorum cum porro?",
              tags: ["React", "Node.js"],
              href: "#",
            },
            {
              title: "Projeto 3",
              description:
                "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam aperiam laborum quibusdam est et eaque consectetur totam neque, debitis animi incidunt, ipsum id officiis excepturi libero eius ab nostrum doloremque? Amet quam ducimus eligendi illo obcaecati illum consequatur vitae maxime minima magni, exercitationem aspernatur, sed, mollitia aperiam dolorum cum porro?",
              tags: ["NestJS", "PostgreSQL"],
              href: "#",
            },
            {
              title: "Projeto 4",
              description:
                "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate optio quos hic laudantium quibusdam cumque ducimus dolores ad sint fugiat, quidem commodi, deserunt debitis ut nam explicabo vitae unde voluptatem ab distinctio in odio laborum. Labore, reprehenderit. Mollitia unde, ab sapiente repudiandae minus sed eveniet quisquam natus omnis ratione pariatur?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate optio quos hic laudantium quibusdam cumque ducimus dolores ad sint fugiat, quidem commodi, deserunt debitis ut nam explicabo vitae unde voluptatem ab distinctio in odio laborum. Labore, reprehenderit. Mollitia unde, ab sapiente repudiandae minus sed eveniet quisquam natus omnis ratione pariatur?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate optio quos hic laudantium quibusdam cumque ducimus dolores ad sint fugiat, quidem commodi, deserunt debitis ut nam explicabo vitae unde voluptatem ab distinctio in odio laborum. Labore, reprehenderit. Mollitia unde, ab sapiente repudiandae minus sed eveniet quisquam natus omnis ratione pariatur?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate optio quos hic laudantium quibusdam cumque ducimus dolores ad sint fugiat, quidem commodi, deserunt debitis ut nam explicabo vitae unde voluptatem ab distinctio in odio laborum. Labore, reprehenderit. Mollitia unde, ab sapiente repudiandae minus sed eveniet quisquam natus omnis ratione pariatur?",
              tags: ["NestJS", "PostgreSQL"],
              href: "#",
            },
            {
              title: "Projeto 5",
              description:
                "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam aperiam laborum quibusdam est et eaque consectetur totam neque, debitis animi incidunt, ipsum id officiis excepturi libero eius ab nostrum doloremque? Amet quam ducimus eligendi illo obcaecati illum consequatur vitae maxime minima magni, exercitationem aspernatur, sed, mollitia aperiam dolorum cum porro?",
              tags: ["NestJS", "PostgreSQL"],
              href: "#",
            },
            {
              title: "Projeto 6",
              description:
                "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam aperiam laborum quibusdam est et eaque consectetur totam neque, debitis animi incidunt, ipsum id officiis excepturi libero eius ab nostrum doloremque? Amet quam ducimus eligendi illo obcaecati illum consequatur vitae maxime minima magni, exercitationem aspernatur, sed, mollitia aperiam dolorum cum porro?",
              tags: ["NestJS", "PostgreSQL"],
              href: "#",
            },
          ]}
        />
      </div>
      <div className="bg-amber-600 w-full mt-[50px]">AQUI É UMA DIV</div>
    </>
  );
};
