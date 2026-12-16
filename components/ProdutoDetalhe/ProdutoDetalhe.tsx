
import { Produto } from '@/models/interfaces';

interface ProdutoDetalheProps {
    produto: Produto;
}

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
    return (
        <article className="bg-white rounded-xl shadow-lg p-6 md:p-10">

            <div className="flex flex-col md:flex-row gap-8">

                <div className="flex-1 flex justify-center items-center">
                    <img
                        src={`https://deisishop.pw.deisi.ulusofona.pt${produto.image}`}
                        alt={produto.title}
                        className="max-h-80 max-w-full object-contain"
                    />
                </div>

                <div className="flex-1">

                    <p className="text-sm text-blue-600 font-semibold mb-2">
                        {produto.category}
                    </p>

                    <h1 className="text-3xl font-bold text-gray-800 mb-4">
                        {produto.title}
                    </h1>

                    <p className="text-gray-600 leading-relaxed mb-6">
                        {produto.description}
                    </p>

                    <p className="text-2xl font-bold text-blue-600 mb-4">
                        {produto.price} €
                    </p>

                    <div className="border-t pt-4 text-gray-700">
                        <p>
                            <strong>Avaliação:</strong> {produto.rating.rate} / 5
                        </p>

                        <p>
                            <strong>Número de avaliações:</strong> {produto.rating.count}
                        </p>
                    </div>

                </div>

            </div>

        </article>
    );
}
