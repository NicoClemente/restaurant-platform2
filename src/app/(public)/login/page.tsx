import Link from "next/link";

export default function PublicLoginPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-md flex-col px-6 py-16">
        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-semibold text-slate-900">Ingresar</h1>
          <p className="mt-2 text-sm text-slate-500">
            Accede a tu cuenta para guardar favoritos y pedidos.
          </p>
          <form className="mt-6 space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-sm focus:border-slate-400 focus:outline-none"
            />
            <input
              type="password"
              placeholder="Contrasena"
              className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-sm focus:border-slate-400 focus:outline-none"
            />
            <button
              type="button"
              className="h-12 w-full rounded-2xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Iniciar sesion
            </button>
          </form>
          <p className="mt-6 text-sm text-slate-500">
            No tenes cuenta?{" "}
            <Link href="/register" className="font-semibold text-slate-900">
              Crear cuenta
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
