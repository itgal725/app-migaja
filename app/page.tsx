import Link from "next/link";
import { Caprasimo } from "next/font/google";

// letra para el título
const fuenteTitulo = Caprasimo({ subsets: ["latin"], weight: "400" });

export default function Home() {
  return (
    <main className="min-h-screen bg-[url('/fondo.jpeg')] bg-cover bg-center text-black p-8 pt-16 flex flex-col items-center gap-6">
      <h1 className={`${fuenteTitulo.className} text-8xl text-[#8b4a2b]`}>La migaja</h1>
      <p className="text-xl">Hecho con amor, migaja por migaja</p>

      <div className="flex gap-6">
        {/* link al menú público */}
        <Link
          href="/menu"
          className="bg-red-700 text-white text-xl px-8 py-4 rounded-xl"
        >
          Ver menú
        </Link>

        </div>
    </main>
  );
}