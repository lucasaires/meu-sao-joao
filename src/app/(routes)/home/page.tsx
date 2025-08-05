import MainLayout from '@/components/layout/MainLayout';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Home - Meu São João',
  description: 'Bem-vindo ao maior festival de São João do Brasil',
};

export default function HomePage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] w-full flex items-center justify-center text-center mb-12">
        {/* Background Image - você pode substituir por uma imagem real de festa junina */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70 z-10" />
          <Image
            src="https://via.placeholder.com/1920x1080?text=Sao+Joao+Festival"
            alt="Festival de São João"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
        
        {/* Content overlay */}
        <div className="relative z-20 text-white max-w-4xl px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Meu São João</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            A maior celebração junina do Brasil. Uma festa de tradição, cultura e muita alegria!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              href="/programacao" 
              className="bg-white text-black px-8 py-3 rounded-full font-bold transition hover:bg-opacity-90"
            >
              Ver Programação
            </Link>
            <Link 
              href="/galeria" 
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold transition hover:bg-white/10"
            >
              Galeria de Fotos
            </Link>
          </div>
        </div>
      </section>
      
      {/* Countdown Section */}
      <section className="py-12 text-center">
        <h2 className="text-3xl font-bold mb-2">Contagem Regressiva</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">O festival começa em:</p>
        
        <div className="flex justify-center gap-4 md:gap-8">
          {/* Esses valores seriam dinâmicos com JavaScript */}
          <div className="flex flex-col">
            <span className="text-4xl md:text-5xl font-bold">23</span>
            <span className="text-sm uppercase text-gray-500 dark:text-gray-400">Dias</span>
          </div>
          <div className="flex flex-col">
            <span className="text-4xl md:text-5xl font-bold">12</span>
            <span className="text-sm uppercase text-gray-500 dark:text-gray-400">Horas</span>
          </div>
          <div className="flex flex-col">
            <span className="text-4xl md:text-5xl font-bold">45</span>
            <span className="text-sm uppercase text-gray-500 dark:text-gray-400">Minutos</span>
          </div>
          <div className="flex flex-col">
            <span className="text-4xl md:text-5xl font-bold">19</span>
            <span className="text-sm uppercase text-gray-500 dark:text-gray-400">Segundos</span>
          </div>
        </div>
      </section>
      
      {/* Attractions Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Atrações Principais</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Atração 1 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md">
              <div className="h-48 relative">
                <Image
                  src="https://via.placeholder.com/400x300?text=Artista+1"
                  alt="Artista 1"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Luiz Gonzaga Jr.</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">24 de Junho • 21:00</p>
                <p>Um dos maiores nomes do forró atual, trazendo o melhor do ritmo tradicional.</p>
              </div>
            </div>
            
            {/* Atração 2 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md">
              <div className="h-48 relative">
                <Image
                  src="https://via.placeholder.com/400x300?text=Artista+2"
                  alt="Artista 2"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Quadrilha Raízes</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">25 de Junho • 19:30</p>
                <p>A premiada quadrilha traz um espetáculo de dança, cores e tradição junina.</p>
              </div>
            </div>
            
            {/* Atração 3 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md">
              <div className="h-48 relative">
                <Image
                  src="https://via.placeholder.com/400x300?text=Artista+3"
                  alt="Artista 3"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Maria das Flores</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">26 de Junho • 20:00</p>
                <p>A rainha do baião que conquista públicos de todas as idades.</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-10">
            <Link 
              href="/programacao" 
              className="inline-block px-8 py-3 bg-foreground text-background rounded-full font-medium hover:bg-opacity-90 transition"
            >
              Ver Programação Completa
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}