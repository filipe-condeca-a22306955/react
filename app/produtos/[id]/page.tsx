
'use client'

import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import useSWR from 'swr';
import Link from 'next/link';
import { Produto } from '@/models/interfaces';
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe';

const fetcher = (url: string) => fetch(url).then(res => res.json());

function ProdutoPageContent() {

    const params = useParams<{ id: string }>();
    const id = params.id;

    const { data, error, isLoading } = useSWR<Produto>(
        `https://deisishop.pw.deisi.ulusofona.pt/products/${id}`,
        fetcher
    );

    if (error) return <p>Erro ao carregar produto</p>;
    if (isLoading) return <p>Carregando...</p>;
    if (!data) return <p>Produto não encontrado</p>;

    return (
        <div className="max-w-5xl mx-auto p-6">

            <ProdutoDetalhe produto={data} />

            <div className="mt-6">
                <Link
                    href="/produtos"
                    className="inline-block bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Voltar aos produtos
                </Link>
            </div>

        </div>
    );
}

export default function ProdutoPage() {
    return (
        <Suspense fallback={<p>Carregando...</p>}>
            <ProdutoPageContent />
        </Suspense>
    );
}
