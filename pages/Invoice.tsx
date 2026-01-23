import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Order } from '../types';
import { useAuth } from '../context/AuthContext';
import { Printer, CheckCircle, Home, LayoutDashboard } from 'lucide-react';

export const Invoice: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (id) {
      api.getOrder(id).then(setOrder);
    }
  }, [id]);

  if (!order) return <div className="p-10 text-center">Carregando nota fiscal...</div>;

  // Define o destino do botão voltar baseado no papel do usuário
  // Se for admin, volta para o dashboard. Se for vendedor, volta para a loja para vender mais.
  const backLink = user?.role === 'admin' ? '/admin/dashboard' : '/';
  const backLabel = user?.role === 'admin' ? 'Voltar ao Painel' : 'Voltar à Loja';

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex flex-col items-center">
        
        {/* Success Message */}
        <div className="mb-8 text-center animate-fade-in">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Pedido Realizado!</h1>
            <p className="text-gray-500">Seu pedido foi processado com sucesso.</p>
        </div>

        {/* Receipt / Invoice */}
        <div id="invoice-print" className="bg-white shadow-xl w-full max-w-md p-8 rounded-sm relative text-gray-800 font-mono text-sm leading-relaxed border-t-8 border-brand-600">
            <div className="text-center mb-6 border-b border-dashed pb-6">
                <h2 className="text-xl font-bold uppercase tracking-widest mb-1">PetAmigo Market</h2>
                <p className="text-xs text-gray-500">CNPJ: 00.000.000/0001-99</p>
                <p className="text-xs text-gray-500">Rua dos Bichinhos, 123 - São Paulo/SP</p>
            </div>

            <div className="mb-6 space-y-1">
                <div className="flex justify-between">
                    <span>Pedido:</span>
                    <span className="font-bold">{order.id}</span>
                </div>
                <div className="flex justify-between">
                    <span>Data:</span>
                    <span>{new Date(order.date || Date.now()).toLocaleDateString()}</span>
                </div>
                {order.sellerName && (
                     <div className="flex justify-between">
                        <span>Vendedor:</span>
                        <span className="font-bold">{order.sellerName}</span>
                    </div>
                )}
            </div>

            <div className="border-t border-b border-dashed py-4 mb-4">
                <p className="font-bold mb-2">Cliente:</p>
                <p>{order.customer.name}</p>
                <p>{order.customer.phone}</p>
                {order.customer.cpf && <p>CPF: {order.customer.cpf}</p>}
                
                <p className="font-bold mt-4 mb-2">Entrega:</p>
                {order.delivery.method === 'pickup' ? (
                    <p>Retirada na Loja</p>
                ) : (
                    <p>{order.delivery.address?.street}, {order.delivery.address?.number} - {order.delivery.address?.district}</p>
                )}
            </div>

            <div className="mb-6">
                <table className="w-full text-left mb-4">
                    <thead>
                        <tr className="border-b">
                            <th className="pb-2">Qtd</th>
                            <th className="pb-2">Item</th>
                            <th className="pb-2 text-right">Valor</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order.items.map((item, i) => (
                            <tr key={i}>
                                <td className="py-1 align-top">{item.quantity}x</td>
                                <td className="py-1 align-top">{item.name}</td>
                                <td className="py-1 text-right whitespace-nowrap">{(item.promoPrice || item.price).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="flex justify-between font-bold text-lg border-t border-dashed pt-4">
                    <span>TOTAL</span>
                    <span>R$ {order.total.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Pagamento:</span>
                    <span className="uppercase">{order.payment.method.replace('_', ' ')}</span>
                </div>
            </div>

            <div className="text-center text-xs text-gray-400 mt-8">
                <p>Obrigado pela preferência!</p>
                <p>Volte sempre.</p>
            </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex gap-4 print:hidden">
            <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 bg-gray-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-900 transition-colors"
            >
                <Printer className="w-5 h-5" /> Imprimir
            </button>
             <Link 
                to={backLink}
                className="flex items-center gap-2 bg-brand-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors"
            >
                {user?.role === 'admin' ? <LayoutDashboard className="w-5 h-5" /> : <Home className="w-5 h-5" />} 
                {backLabel}
            </Link>
        </div>

        <style>{`
            @media print {
                body * {
                    visibility: hidden;
                }
                #invoice-print, #invoice-print * {
                    visibility: visible;
                }
                #invoice-print {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                    box-shadow: none;
                    border: none;
                }
            }
        `}</style>
    </div>
  );
};