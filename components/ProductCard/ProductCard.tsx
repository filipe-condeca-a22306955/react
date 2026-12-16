
import Link from 'next/link';
import { Produto } from '@/models/interfaces';

interface ProductCardProps {
    produto: Produto;
    onAdd?: (produto: Produto) => void;
    onRemove?: (produto: Produto) => void;
}

export default function ProductCard({ produto, onAdd, onRemove }: ProductCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition-shadow duration-300">

            <div className="h-56 flex items-center justify-center mb-4">
                <img
                    src={`https://deisishop.pw.deisi.ulusofona.pt${produto.image}`}
                    alt={produto.title}
                    className="max-h-full max-w-full object-contain"
                />
            </div>

            <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {produto.title}
            </h2>

            <p className="text-xl font-bold text-blue-600 mb-3">
                {produto.price} €
            </p>

            <p className="text-sm text-gray-500 mb-4">
                {produto.category}
            </p>

            <div className="flex flex-wrap gap-2">

                <Link
                    href={`/produtos/${produto.id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    +info
                </Link>

                {onAdd && (
                    <button
                        onClick={() => onAdd(produto)}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                        Adicionar ao carrinho
                    </button>
                )}

                {onRemove && (
                    <button
                        onClick={() => onRemove(produto)}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                    >
                        Remover
                    </button>
                )}

            </div>
        </div>
    );
}
