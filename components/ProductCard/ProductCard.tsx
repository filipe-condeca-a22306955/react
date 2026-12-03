import { Produto } from '@/models/interfaces';

interface ProductCardProps {
    produto: Produto;
}

export default function ProductCard({ produto }: ProductCardProps) {
    return (
        <div>
            <img src={produto.image} 
            alt={produto.title} 
            width="150" />

            <h2>{produto.title}</h2>

            <p>{produto.price} €</p>
        </div>
    );
}