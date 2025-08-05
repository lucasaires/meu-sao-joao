import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full py-8 border-t border-black/[.08] dark:border-white/[.145] mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col items-center md:items-start mb-8 md:mb-0">
            
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} Meu São João. Todos os direitos reservados.
            </p>
          </div>
          
          <div className="flex gap-[24px] flex-wrap items-center justify-center">
            <Link
              className="flex items-center gap-2 hover:underline hover:underline-offset-4"
              href="/programacao"
            >
              <Image
                aria-hidden
                src="/file.svg"
                alt="Ícone de arquivo"
                width={16}
                height={16}
              />
              Programação
            </Link>
            <Link
              className="flex items-center gap-2 hover:underline hover:underline-offset-4"
              href="/galeria"
            >
              <Image
                aria-hidden
                src="/window.svg"
                alt="Ícone de janela"
                width={16}
                height={16}
              />
              Galeria
            </Link>
            <Link
              className="flex items-center gap-2 hover:underline hover:underline-offset-4"
              href="/about"
            >
              <Image
                aria-hidden
                src="/globe.svg"
                alt="Ícone de globo"
                width={16}
                height={16}
              />
              Sobre nós
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}