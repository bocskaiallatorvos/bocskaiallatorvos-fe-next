'use client';

import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';


export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <span className="logo w-14 h-14 bg-cover bg-center"></span>

            {/*<Stethoscope className="w-8 h-8 text-brandButton" />*/}
            <div>
              <h1 className="text-2xl font-bold text-brandHeaderColor">Bocskai <span className="hidden sm:inline">Állategészségügyi Centrum</span></h1>
              <span className="hidden sm:inline text-brandColor">Állatorvosi Rendelő</span>
              <span className="inline sm:hidden text-brandColor">Állategészségügyi Centrum</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/rolunk"
              className={`transition ${isActive('/rolunk') ? 'text-brandButton font-medium' : 'text-brandHeaderColor hover:text-brandButton'}`}
            >
              Rólunk
            </Link>
            <Link
              href="/szolgaltatasok"
              className={`transition ${isActive('/szolgaltatasok') ? 'text-brandButton font-medium' : 'text-brandHeaderColor hover:text-brandButton'}`}
            >
              Szolgáltatások
            </Link>
            <Link
              href="/blog"
              className={`transition ${isActive('/blog') ? 'text-brandButton font-medium' : 'text-brandHeaderColor hover:text-brandButton'}`}
            >
              Blog
            </Link>

            {/*<Link
              href="/gyik"
              className={`transition ${isActive('/gyik') ? 'text-brandButton font-medium' : 'text-brandHeaderColor hover:text-brandButton'}`}
            >
              GYIK
            </Link>*/}

            <Link
              href="/arlista"
              className={`transition ${isActive('/arlista') ? 'text-brandButton font-medium' : 'text-brandHeaderColor hover:text-brandButton'}`}
            >
              Árlista
            </Link>

            <Link
              href="/galeria"
              className={`transition ${isActive('/galeria') ? 'text-brandButton font-medium' : 'text-brandHeaderColor hover:text-brandButton'}`}
            >
              Galéria
            </Link>

            <Link
              href="/kapcsolat"
              className={`transition ${isActive('/kapcsolat') ? 'text-brandButton font-medium' : 'text-brandHeaderColor hover:text-brandButton'}`}
            >
              Kapcsolat
            </Link>

          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-6 px-4 space-y-2 backdrop-blur-xl bg-white/80 shadow-xl rounded-2xl border border-white/40 animate-slideDown">
           {/* { href: "/gyik", label: "GYIK" }, */}
            {[
              { href: "/rolunk", label: "Rólunk" },
              { href: "/szolgaltatasok", label: "Szolgáltatások" },
              { href: "/blog", label: "Blog" },
              { href: "/arlista", label: "Árlista" },
              { href: "/galeria", label: "Galéria" },
              { href: "/kapcsolat", label: "Kapcsolat" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                className={`block w-full text-left text-lg font-medium transition-all duration-300 py-3 px-3 rounded-xl ${isActive(href)
                    ? 'bg-brandButton text-white shadow-lg scale-[1.02]'
                    : 'text-gray-700 hover:bg-brandButton/10 hover:text-brandButtonHover'
                  }`}
              >
                {label}
              </Link>
            ))}

            <div className="pt-3 border-t border-gray-200/70">
              <p className="text-gray-700 font-semibold mb-2">Pályázatok</p>
              <div className="ml-3 space-y-1">
                <Link
                  href="/palyazatok/ginop-2017-01597"
                  onClick={closeMenu}
                  className="block text-gray-600 hover:text-brandButtonHover transition-colors"
                >
                  GINOP-2017-01597
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
