import MainLayout from '@/components/layout/MainLayout';
import Image from 'next/image';

export const metadata = {
  title: 'Sobre o Festival - Meu São João',
  description: 'Conheça a história e tradição do nosso festival de São João',
};

export default function About() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Bandeirinhas decorativas no topo */}
        <div className="w-full h-8 mb-8 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0,0 L20,40 L40,0 L60,40\' stroke=\'none\' fill=\'%23e63946\' /%3E%3Cpath d=\'M20,0 L40,40 L60,0\' stroke=\'none\' fill=\'%23f77f00\' /%3E%3C/svg%3E')] bg-repeat-x"></div>
        
        <h1 className="text-3xl md:text-5xl font-bold mb-8 text-center festa-title">Sobre o Festival</h1>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-lg mb-6 border-l-4 border-[var(--accent-orange)] pl-4">
            O festival <strong className="text-[var(--accent-red)]">Meu São João</strong> celebra a rica tradição das festas juninas no Nordeste brasileiro, 
            reunindo música, dança, gastronomia e cultura em um só lugar.
          </p>
          
          {/* Imagem com moldura estilo São João */}
          <div className="my-8 rounded-lg overflow-hidden w-full h-64 relative border-4 border-dashed border-[var(--accent-yellow)] p-2 bg-white">
            <div className="absolute inset-0 m-2">
              {/* <Image 
                src="https://via.placeholder.com/1200x500?text=Festa+Junina" 
                alt="Festa de São João" 
                fill
                style={{ objectFit: 'cover' }}
                priority
              /> */}
            </div>
          </div>
          
          <h2 className="text-2xl font-bold mt-10 mb-4 text-[var(--accent-red)] flex items-center">
            <span className="inline-block w-6 h-6 mr-2 bg-[var(--accent-yellow)] rounded-full"></span>
            Nossa História
          </h2>
          
          <p className="bg-white/50 p-4 rounded-lg">
            Nascido da paixão pelas tradições nordestinas, o festival Meu São João teve início em 2010 
            como uma pequena celebração comunitária e cresceu para se tornar um dos eventos mais 
            aguardados do período junino no Brasil.
          </p>
          
          <p className="bg-white/50 p-4 rounded-lg mt-4">
            Ao longo dos anos, mantivemos nosso compromisso de preservar a autenticidade das festas 
            juninas enquanto oferecemos uma experiência moderna e inclusiva para todos os públicos.
          </p>
          
          <h2 className="text-2xl font-bold mt-10 mb-4 text-[var(--accent-red)] flex items-center">
            <span className="inline-block w-6 h-6 mr-2 bg-[var(--accent-yellow)] rounded-full"></span>
            O Que Oferecemos
          </h2>
          
          <ul className="list-none pl-0 space-y-2">
            {[
              'Shows com grandes nomes da música brasileira',
              'Quadrilhas juninas tradicionais e contemporâneas',
              'Gastronomia típica com os melhores sabores do Nordeste',
              'Espaço para artesanato e cultura popular',
              'Atividades para toda a família'
            ].map((item, index) => (
              <li key={index} className="flex items-center bg-white/50 p-3 rounded-lg">
                <span className="inline-block w-4 h-4 mr-3 bg-[var(--accent-orange)] rotate-45"></span>
                {item}
              </li>
            ))}
          </ul>
          
          <h2 className="text-2xl font-bold mt-10 mb-4 text-[var(--accent-red)] flex items-center">
            <span className="inline-block w-6 h-6 mr-2 bg-[var(--accent-yellow)] rounded-full"></span>
            Venha Celebrar Conosco
          </h2>
          
          <p className="bg-white/50 p-4 rounded-lg">
            O Meu São João é mais que um festival - é uma celebração da nossa identidade cultural, 
            um espaço de encontro e alegria onde preservamos nossas raízes enquanto construímos 
            novas memórias. Junte-se a nós nesta grande festa!
          </p>
          
          {/* Botão estilo São João */}
          <div className="mt-10 text-center">
            <a href="/programacao" className="btn-junino inline-block">
              Ver Programação da Festa
            </a>
          </div>
        </div>
        
        {/* Bandeirinhas decorativas no rodapé */}
        <div className="w-full h-8 mt-12 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0,40 L20,0 L40,40 L60,0\' stroke=\'none\' fill=\'%232a9d8f\' /%3E%3Cpath d=\'M20,40 L40,0 L60,40\' stroke=\'none\' fill=\'%23fcbf49\' /%3E%3C/svg%3E')] bg-repeat-x"></div>
      </div>
    </MainLayout>
  );
}