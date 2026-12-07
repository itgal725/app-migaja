import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[url('/fondo.jpeg')] bg-cover bg-center text-black p-8 pt-16 flex flex-col items-center gap-6">
      <h1 className="text-5xl font-bold">Menú de la migaja</h1>
      <p className="text-xl">Mira nuestros platillos o administra el menú.</p>

      <div className="flex gap-6">
        {/* link al menú público */}
        <Link
          href="/menu"
          className="bg-pink-500 text-white text-xl px-8 py-4 rounded-xl"
        >
          Ver menú
        </Link>

        {/* link al administrador */}
        <Link
          href="/dashboard/menu"
          className="border-2 border-pink-500 text-pink-600 text-xl px-8 py-4 rounded-xl"
        >
          Administrar menú
        </Link>
      </div>
    </main>
  );
}