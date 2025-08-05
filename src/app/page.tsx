import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Head>
        <title>São João de Campina</title>
        <meta
          name="description"
          content="Centralizador de eventos de São João em Campina Grande e região"
        />
      </Head>

      {/* Hero section with purple background */}
      <section className="bg-[#4B2E83] text-white py-16 px-6 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            O Maior <span className="text-yellow-400">São João do</span> Mundo{" "}
            <br />
            na palma da sua mão!
          </h1>
          <p className="text-lg mt-4">
            Confira atrações, horários e locais da festa em <br />
            Campina Grande e região
          </p>

          <div className="mt-8 flex justify-center flex-wrap gap-4">
            <a
              href="/programacao"
              className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg shadow hover:bg-yellow-300 transition"
            >
              Ver Programação
            </a>
            <a
              href="/programacao"
              className="bg-white text-[#4B2E83] font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
            >
              Ver Mapa Interativo
            </a>
          </div>
        </div>

        {/* Confetes (opcional): simulando efeito visual do print */}
        <div className="absolute inset-0 pointer-events-none bg-[url('/confetes.png')] bg-cover opacity-20" />
      </section>

      {/* Programação em Destaque */}
      <section className="bg-[#FDF9F3] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2B1970] mb-8">
            Programação em Destaque
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-lg shadow p-4">
              <Image
                src="/elba.jpg" // coloque a imagem em /public/elba.jpg
                alt="Elba Ramalho"
                width={400}
                height={250}
                className="rounded-md object-cover w-full h-48"
              />
              <h3 className="mt-4 font-semibold text-[#2B1970]">
                Show de Elba Ramalho
              </h3>
              <p className="text-sm text-gray-600 mt-1">📍 Palco Principal</p>
              <p className="text-sm text-gray-600">📅 23 de junho – 22:00</p>
              <a
                href="#"
                className="text-[#2B1970] font-semibold mt-2 inline-block"
              >
                Mais detalhes
              </a>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-lg shadow p-4 relative">
              <Image
                src="/quadrilha.jpg" // coloque a imagem em /public/quadrilha.jpg
                alt="Quadrilha Tradicional"
                width={400}
                height={250}
                className="rounded-md object-cover w-full h-48"
              />
              <h3 className="mt-4 font-semibold text-[#2B1970]">
                Quadrilha Tradicional
              </h3>
              <p className="text-sm text-gray-600 mt-1">📍 Ilha de Forró</p>
              <p className="text-sm text-gray-600">📅 19 de junho – 18:00</p>
              <div className="flex justify-between items-center mt-2">
                <a href="#" className="text-[#2B1970] font-semibold">
                  Mais detalhes
                </a>
                <span className="text-xs bg-[#00B386] text-white px-2 py-1 rounded-full font-bold">
                  GRÁTIS
                </span>
              </div>
            </div>

            {/* Mapa Mini */}
            <div className="bg-white rounded-lg shadow p-4 flex flex-col justify-between">
              <Image
                src="/mapa-mini.png" // coloque a imagem em /public/mapa-mini.png
                alt="Mapa"
                width={400}
                height={250}
                className="rounded-md object-cover w-full h-48"
              />
              <ul className="text-sm text-gray-700 mt-4 space-y-1">
                <li>🟥 Palco Principal</li>
                <li>🟧 Ilha do Forró</li>
                <li>🟦 Estacionamentos</li>
                <li>🟨 Pontes turísticas</li>
              </ul>
              <a
                href="/mapa"
                className="text-sm text-[#2B1970] font-semibold mt-3 underline self-end"
              >
                Ampliar mapa
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Destaques e Atrações */}
      <section className="py-12 container mx-auto px-4 border-t border-gray-200">
        <h2 className="text-2xl md:text-3xl font-bold text-[#2B1970] mb-8">
          Destaques e Atrações
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Destaque - Zé Neto & Cristiano */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="h-40 bg-gray-200 relative">
              {/* <Image 
                src="https://placehold.co/400x300/jpeg?text=Ze+Neto+e+Cristiano" 
                alt="Zé Neto & Cristiano" 
                layout="fill"
                objectFit="cover"
              /> */}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-[#2B1970]">Zé Neto & Cristiano</h3>
              <p className="text-sm text-gray-600 font-medium">15 JUN</p>
              <p className="text-sm mt-1">Veja opções de hotéis e pousadas</p>
            </div>
          </div>

          {/* Destaque - Festival de Culinária */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="h-40 bg-gray-200 relative">
              {/* <Image 
                src="https://placehold.co/400x300/jpeg?text=Festival+Culinaria" 
                alt="Festival de Culinária" 
                layout="fill"
                objectFit="cover"
              /> */}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-[#2B1970]">
                Festival de Culinária
              </h3>
              <p className="text-sm text-gray-600 font-medium">18 JUN</p>
              <p className="text-sm mt-1">Informações sobre transporte</p>
            </div>
          </div>

          {/* Destaque - Cavalhada Junina */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="h-40 bg-gray-200 relative">
              {/* <Image 
                src="https://placehold.co/400x300/jpeg?text=Cavalhada+Junina" 
                alt="Cavalhada Junina" 
                layout="fill"
                objectFit="cover"
              /> */}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-[#2B1970]">Cavalhada Junina</h3>
              <p className="text-sm text-gray-600 font-medium">21 JUN</p>
              <p className="text-sm mt-1">Orientações para um evento seguro</p>
            </div>
          </div>

          {/* Destaque - Saia Rodada */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="h-40 bg-gray-200 relative">
              {/* <Image 
                src="https://placehold.co/400x300/jpeg?text=Saia+Rodada" 
                alt="Saia Rodada" 
                layout="fill"
                objectFit="cover"
              /> */}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-[#2B1970]">Saja Rodada</h3>
              <p className="text-sm text-gray-600 font-medium">25 JUN</p>
              <p className="text-sm mt-1">Acompanhe mais no instagram</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dicas e Notícias */}
      <section className="py-12 container mx-auto px-4 border-t border-gray-200">
        <h2 className="text-2xl md:text-3xl font-bold text-[#2B1970] mb-8">
          Dicas & Notícias
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Dica - Localização */}
          <div className="bg-[#4B2E83] rounded-lg p-6 text-center text-white">
            <div className="text-4xl mb-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-1">Como chegar</h3>
            <p className="text-sm opacity-80">Veja as melhores rotas</p>
          </div>

          {/* Dica - Transporte */}
          <div className="bg-[#4B2E83] rounded-lg p-6 text-center text-white">
            <div className="text-4xl mb-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-1">Transporte</h3>
            <p className="text-sm opacity-80">Opções de deslocamento</p>
          </div>

          {/* Dica - Alertas */}
          <div className="bg-[#4B2E83] rounded-lg p-6 text-center text-white">
            <div className="text-4xl mb-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-1">Alertas</h3>
            <p className="text-sm opacity-80">Informações importantes</p>
          </div>

          {/* Dica - Redes sociais */}
          <div className="bg-[#4B2E83] rounded-lg p-6 text-center text-white">
            <div className="text-4xl mb-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-1">Redes Sociais</h3>
            <p className="text-sm opacity-80">Siga-nos e fique atualizado</p>
          </div>
        </div>
      </section>

      <footer className="bg-yellow-800 text-white py-6 text-center">
        <p>
          © {new Date().getFullYear()} São João de Campina. Todos os direitos
          reservados.
        </p>
      </footer>
    </div>
  );
}
