"use client";

import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface BackToListLinkProps {
  /** A lista útvonala, pl. `/blog` */
  basePath: string;
  className?: string;
  children: ReactNode;
}

function Inner({ basePath, className, children }: BackToListLinkProps) {
  const page = Number(useSearchParams().get("page"));
  const href = page > 1 ? `${basePath}?page=${page}` : basePath;

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/**
 * „Vissza a listához” link, ami a listaoldal azon lapjára visz vissza, ahonnan
 * a részletes oldalt megnyitották (`?page=` paraméter). A Suspense miatt a
 * részletező oldal statikus marad; a fallback a lista első oldalára mutat.
 */
export default function BackToListLink(props: BackToListLinkProps) {
  return (
    <Suspense
      fallback={
        <Link href={props.basePath} className={props.className}>
          {props.children}
        </Link>
      }
    >
      <Inner {...props} />
    </Suspense>
  );
}
