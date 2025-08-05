import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full py-4 border-b border-black/[.08] dark:border-white/[.145]">
      <div className="container mx-auto px-4 flex justify-between items-center">
        
        <nav className="hidden md:flex gap-6">
          <Link href="/" className="hover:underline hover:underline-offset-4">
            Home
          </Link>
          <Link href="/about" className="hover:underline hover:underline-offset-4">
            Sobre
          </Link>
          <Link href="/programacao" className="hover:underline hover:underline-offset-4">
            Programação
          </Link>
          <Link href="/galeria" className="hover:underline hover:underline-offset-4">
            Galeria
          </Link>
        </nav>
        <button className="md:hidden">
          <span className="sr-only">Abrir menu</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </header>
  );
}