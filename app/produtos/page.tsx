'use client'

import { useState, useEffect } from 'react'
import useSWR from 'swr';
import { Produto } from '@/models/interfaces';
import ProductCard from '@/components/ProductCard/ProductCard';


const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function ProdutosPage() {

  const {data, error, isLoading} = useSWR<Produto[]>('https://deisishop.pw.deisi.ulusofona.pt/products', fetcher);

  if (error) return <p>Erro ao carregar</p>;
  if (isLoading) return <p>Carregando...</p>;
  if (!data) return <p>Sem Produtos</p>;





  

  return (
    <div>
        {data.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
        ))}
    </div>
);
}