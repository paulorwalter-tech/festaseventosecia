import type { ReactNode } from 'react'

// Regra da casa: todo link externo abre em nova aba; link de parceiro leva rel="sponsored".
export function LinkExterno({ href, children, parceiro = false }: { href: string; children: ReactNode; parceiro?: boolean }) {
  return (
    <a href={href} target="_blank" rel={parceiro ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}>
      {children}
    </a>
  )
}
