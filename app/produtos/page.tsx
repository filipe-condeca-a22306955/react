
'use client'

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import { Produto } from '@/models/interfaces';
import ProductCard from '@/components/ProductCard/ProductCard';

const fetcher = (url: string) => fetch(url).then(res => res.json());

interface CompraResposta {
    totalCost: string;
    reference: string;
    message: string;
    error: string;
}

export default function ProdutosPage() {

    const { data, error, isLoading } = useSWR<Produto[]>(
        'https://deisishop.pw.deisi.ulusofona.pt/products',
        fetcher
    );


const buyProducts = async () => {
    if (cart.length === 0) return;

    setBuying(true);
    setPurchaseResult(null);

    try {
        const response = await fetch(
            'https://deisishop.pw.deisi.ulusofona.pt/buy',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'accept': '*/*'
                },
                body: JSON.stringify({
                    products: cart.map((produto) => produto.id),
                    student: student,
                    coupon: coupon,
                    name: ''
                })
            }
        );

        const result: CompraResposta = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Erro ao realizar compra');
        }

        setPurchaseResult(result);

        // Limpar carrinho se a API não devolver erros
        if (!result.error) {
            setCart([]);
        }

    } catch (error) {
        setPurchaseResult({
            totalCost: '',
            reference: '',
            message: '',
            error: error instanceof Error
                ? error.message
                : 'Erro inesperado'
        });
    } finally {
        setBuying(false);
    }
};


    const [search, setSearch] = useState('');
    const [filteredData, setFilteredData] = useState<Produto[]>([]);
    const [sort, setSort] = useState('name-asc');
    const [student, setStudent] = useState(false);
    const [coupon, setCoupon] = useState('');
    const [purchaseResult, setPurchaseResult] = useState<any>(null);
    const [buying, setBuying] = useState(false);

    const [cart, setCart] = useState<Produto[]>([]);
    const [cartLoaded, setCartLoaded] = useState(false);

    // Carregar carrinho do localStorage
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');

        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }

        setCartLoaded(true);
    }, []);

    // Guardar carrinho no localStorage sempre que é alterado
    useEffect(() => {
        if (cartLoaded) {
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }, [cart, cartLoaded]);

    // Filtrar e ordenar produtos
    useEffect(() => {
        if (data) {
            let filtered = data.filter((produto) =>
                produto.title.toLowerCase().includes(search.toLowerCase())
            );

            if (sort === 'name-asc') {
                filtered.sort((a, b) => a.title.localeCompare(b.title));
            }
            else if (sort === 'name-desc') {
                filtered.sort((a, b) => b.title.localeCompare(a.title));
            }
            else if (sort === 'price-asc') {
                filtered.sort((a, b) => Number(a.price) - Number(b.price));
            }
            else if (sort === 'price-desc') {
                filtered.sort((a, b) => Number(b.price) - Number(a.price));
            }

            setFilteredData(filtered);
        }
    }, [search, data, sort]);

    // Adicionar produto ao carrinho
    const addToCart = (produto: Produto) => {
        setCart([...cart, produto]);
    };

    // Remover produto do carrinho
    const removeFromCart = (produto: Produto) => {
        const index = cart.findIndex((item) => item.id === produto.id);

        if (index !== -1) {
            const updatedCart = [...cart];
            updatedCart.splice(index, 1);
            setCart(updatedCart);
        }
    };

    // Calcular custo total
    const total = cart.reduce(
        (sum, produto) => sum + Number(produto.price),
        0
    );

    if (error) return <p>Erro ao carregar</p>;
    if (isLoading) return <p>Carregando...</p>;
    if (!data) return <p>Sem Produtos</p>;

    return (
        <div className="max-w-7xl mx-auto p-6">

            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                Os nossos produtos
            </h1>

            {/* Pesquisa */}
            <input
                type="text"
                placeholder="Pesquisar produtos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 mb-4 bg-white text-black placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Ordenação */}
            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full p-3 mb-8 bg-white text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="name-asc">Nome (A-Z)</option>
                <option value="name-desc">Nome (Z-A)</option>
                <option value="price-asc">Preço (crescente)</option>
                <option value="price-desc">Preço (decrescente)</option>
            </select>

            {/* Lista de produtos */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Produtos
            </h2>

            {filteredData.length === 0 ? (
                <p className="text-gray-500 mb-8">
                    Não foram encontrados produtos.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {filteredData.map((produto) => (
                        <ProductCard
                            key={produto.id}
                            produto={produto}
                            onAdd={addToCart}
                        />
                    ))}
                </div>
            )}

            {/* Carrinho */}
            <section className="bg-gray-100 rounded-xl p-6">

                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Carrinho de compras
                </h2>

                {cart.length === 0 ? (
                    <p className="text-gray-500">
                        O carrinho está vazio.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {cart.map((produto, index) => (
                            <ProductCard
                                key={`${produto.id}-${index}`}
                                produto={produto}
                                onRemove={removeFromCart}
                            />
                        ))}
                    </div>
                )}


                {/* Estudante DEISI */}
                <div className="mt-6 flex items-center gap-3">
                    <input
                        type="checkbox"
                        checked={student}
                        onChange={(e) => setStudent(e.target.checked)}
                        className="w-5 h-5"
                    />

                    <label className="text-gray-800">
                        Sou estudante DEISI
                    </label>
                </div>

                {/* Cupão de desconto */}
                <div className="mt-4">
                    <input
                        type="text"
                        placeholder="Código do cupão (opcional)"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="w-full p-3 bg-white text-black border border-gray-300 rounded-lg"
                    />
                </div>

                {/* Botão Comprar */}
                <button
                    onClick={buyProducts}
                    disabled={cart.length === 0 || buying}
                    className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {buying ? 'A processar...' : 'Comprar'}
                </button>

                <div className="border-t border-gray-300 mt-8 pt-6">
                    <p className="text-xl font-bold text-gray-800">
                        Total: {total.toFixed(2)} €
                    </p>
                </div>


                {purchaseResult && (
                    <div className="mt-6 p-5 bg-white rounded-xl shadow-md">

                        {purchaseResult.error ? (
                            <p className="text-red-600 font-semibold">
                                Erro: {purchaseResult.error}
                            </p>
                        ) : (
                            <>
                                <h3 className="text-xl font-bold text-green-600 mb-4">
                                    Resposta da compra
                                </h3>

                                <p className="text-gray-800">
                                    <strong>Custo total:</strong> {purchaseResult.totalCost} €
                                </p>

                                <p className="text-gray-800">
                                    <strong>Referência:</strong> {purchaseResult.reference}
                                </p>

                                <p className="text-gray-800 mt-2">
                                    {purchaseResult.message}
                                </p>
                            </>
                        )}

                    </div>
                )}



                

            </section>

        </div>
    );
}
