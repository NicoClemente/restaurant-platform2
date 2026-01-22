import Link from "next/link";

const navLinks = [
  { href: "/#explorar", label: "Explorar" },
  { href: "/#restaurantes", label: "Restaurantes" },
  { href: "/#categorias", label: "Categorias" },
  { href: "/#seguimiento", label: "Mis pedidos" },
];

type PublicNavProps = {
  variant?: "solid" | "transparent";
};

export const PublicNav = ({ variant = "solid" }: PublicNavProps) => {
  const containerStyles =
    variant === "transparent"
      ? "bg-transparent"
      : "bg-white/80 backdrop-blur border-b border-slate-100";

  return (
    <header className={`sticky top-0 z-30 ${containerStyles}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          MesaLista
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-slate-900">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            Ingresar
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Crear cuenta
          </Link>
        </div>
      </div>
    </header>
  );
};
