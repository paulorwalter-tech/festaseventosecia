import type { Metadata } from 'next'
import { FormSorteio } from '@/components/FormSorteio'
import { metaSocial } from '@/lib/social'

export const metadata: Metadata = metaSocial({
  titulo: 'Sorteio de Amigo Secreto online e grátis',
  descricao:
    'Faça o sorteio do Amigo Secreto, Amigo Chocolate ou do amigo oculto da empresa: link secreto para cada participante e lista de desejos, sem pedir e-mail.',
  caminho: '/sorteio',
  arte: 'pagina/sorteio',
})

type Props = { searchParams: Promise<{ tipo?: string }> }

export default async function Sorteio({ searchParams }: Props) {
  const { tipo } = await searchParams
  return (
    <div className="artigo">
      <h1>Sorteio de Amigo Secreto</h1>
      <p className="resumo">
        Grátis e sem papelzinho. Ninguém tira o próprio nome, cada pessoa vê só quem tirou e todos podem deixar uma lista
        de desejos.
      </p>
      <FormSorteio tipoInicial={tipo} />
      <h2>Como funciona</h2>
      <ol>
        <li>Você digita o nome do grupo e os participantes.</li>
        <li>O site sorteia e mostra um link secreto para cada pessoa.</li>
        <li>Você manda cada link pelo WhatsApp. A pessoa abre, vê quem tirou e escreve a lista de desejos dela.</li>
        <li>Na sua página de organizador, você acompanha quem já abriu.</li>
      </ol>
    </div>
  )
}
