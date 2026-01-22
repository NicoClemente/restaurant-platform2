import Link from "next/link";

import { PublicNav } from "@/ui/public/PublicNav";

const categories = [
  { title: "Pizzas y pastas", description: "Clasicos con envio rapido." },
  { title: "Hamburguesas", description: "Arma tu combo ideal." },
  { title: "Sushi y bowls", description: "Fresco, liviano y sabroso." },
  { title: "Cafeteria", description: "Desayunos y meriendas." },
];

const restaurants = [
  { name: "La Parilla Central", tag: "Parrilla" },
  { name: "Casa Nori", tag: "Sushi" },
  { name: "Milanesa Club", tag: "Casero" },
];

const steps = [
  {
    title: "Elegi tu restaurante",
    description: "Descubri lugares cercanos o buscados por vos.",
  },
  {
    title: "Personaliza tu pedido",
    description: "Sumale extras, notas y combos al instante.",
  },
  {
    title: "Segui tu entrega",
    description: "Notificaciones y estados en tiempo real.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNav variant="transparent" />
      <main>
        <section className="bg-gradient-to-br from-amber-50 via-white to-rose-50">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_0.8fr] md:py-28">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                PedidosYa x Fudo vibes
              </p>
              <h1 className="text-4xl font-semibold text-slate-900 md:text-5xl">
                Pedir comida rica nunca fue tan simple.
              </h1>
              <p className="text-base text-slate-600 md:text-lg">
                Encontra restaurantes, arma tu pedido y segui el estado en un solo
                lugar. Rapido, claro y pensado para vos.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/#explorar"
                  className="flex h-12 items-center justify-center rounded-full bg-slate-900 px-6 text-white hover:bg-slate-800"
                >
                  Explorar restaurantes
                </Link>
                <Link
                  href="/#seguimiento"
                  className="flex h-12 items-center justify-center rounded-full border border-slate-200 px-6 text-slate-700 hover:bg-white"
                >
                  Seguir un pedido
                </Link>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                Buscar cerca de vos
              </h2>
              <p className="text-sm text-slate-500">
                Escribi una direccion o restaurante.
              </p>
              <form className="mt-6 space-y-4">
                <input
                  type="text"
                  placeholder="Ej: Palermo, sushi, cafeteria"
                  className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-sm focus:border-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  className="h-12 w-full rounded-2xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Buscar restaurantes
                </button>
              </form>
              <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                Proba con: "milanesas", "pizza", "almuerzo rapido".
              </div>
            </div>
          </div>
        </section>

        <section id="explorar" className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-semibold text-slate-900">
                Todo para pedir sin vueltas
              </h2>
              <p className="text-slate-600">
                Descubri categorias, restaurantes y pedidos en una sola vista.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-3xl border border-slate-100 bg-slate-50 p-6"
                >
                  <h3 className="text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="restaurantes" className="bg-slate-50">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Restaurantes destacados
                </h2>
                <p className="text-slate-600">
                  Favoritos del barrio con buena reputacion.
                </p>
              </div>
              <Link href="/#categorias" className="text-sm font-semibold text-slate-700">
                Ver categorias
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {restaurants.map((restaurant) => (
                <div
                  key={restaurant.name}
                  className="rounded-3xl border border-slate-100 bg-white p-6"
                >
                  <p className="text-xs font-semibold uppercase text-slate-400">
                    {restaurant.tag}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">
                    {restaurant.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Delivery rapido y retiro en local.
                  </p>
                  <Link
                    href="/#explorar"
                    className="mt-4 inline-flex text-sm font-semibold text-slate-700"
                  >
                    Ver menu
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="categorias" className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="text-2xl font-semibold text-slate-900">Categorias</h2>
            <p className="text-slate-600">
              Todo lo que queres comer, al alcance de un click.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-4">
              {categories.map((category) => (
                <div
                  key={category.title}
                  className="rounded-3xl border border-slate-100 bg-slate-50 p-5"
                >
                  <h3 className="text-base font-semibold text-slate-900">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="seguimiento" className="bg-slate-900 text-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Seguimiento en vivo</h2>
                <p className="text-slate-200">
                  Tu pedido visible desde que lo confirmas hasta que llega a tu mesa
                  o a tu puerta.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-sm text-slate-200">Tenes un codigo?</p>
                <div className="mt-4 flex flex-col gap-3">
                  <input
                    type="text"
                    placeholder="Codigo del pedido"
                    className="h-12 rounded-2xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-slate-300 focus:border-white focus:outline-none"
                  />
                  <button
                    type="button"
                    className="h-12 rounded-2xl bg-white text-sm font-semibold text-slate-900"
                  >
                    Ver estado
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
