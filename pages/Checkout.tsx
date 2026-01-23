import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { StoreSettings } from '../types';
import { Check, Truck, MapPin, CreditCard, Wallet, Banknote, ChevronRight, UploadCloud, Bitcoin, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Checkout: React.FC = () => {
  const { items, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    cpf: '', // Added CPF
    deliveryMethod: 'delivery' as 'delivery' | 'pickup',
    address: { street: '', number: '', district: '', zip: '' },
    paymentMethod: 'pix' as 'pix' | 'credit_card' | 'debit_card' | 'cash' | 'crypto',
    cryptoProofUploaded: false
  });

  useEffect(() => {
    api.getStoreSettings().then(setSettings);
  }, []);

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Seu carrinho está vazio</h2>
          <Link to="/" className="text-brand-600 hover:underline">Voltar para a loja</Link>
        </div>
      </div>
    );
  }

  const shippingCost = formData.deliveryMethod === 'pickup'
    ? 0
    : (settings && cartTotal > settings.freeShippingThreshold ? 0 : settings?.standardShippingCost || 15);

  const total = cartTotal + (shippingCost || 0);

  const handleNext = () => setStep(p => p + 1);
  const handleBack = () => setStep(p => p - 1);

  const handleSubmit = async () => {
    setLoading(true);
    // Identify seller if logged in
    const sellerInfo = user?.role === 'seller' ? { sellerId: user.id, sellerName: user.name } : {};

    const orderData = {
      ...sellerInfo,
      customer: { name: formData.name, phone: formData.phone, cpf: formData.cpf },
      delivery: {
        method: formData.deliveryMethod,
        address: formData.deliveryMethod === 'delivery' ? {
            street: formData.address.street,
            number: formData.address.number,
            district: formData.address.district,
            zipCode: formData.address.zip
        } : undefined
      },
      payment: { method: formData.paymentMethod as any },
      items: items,
      total: total
    };

    const result = await api.createOrder(orderData);
    setLoading(false);
    
    if (result.success) {
      clearCart();
      navigate(`/invoice/${result.orderId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Column: Steps */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 mb-6">
             <Link to="/" className="text-gray-500 hover:text-brand-600">
                <ArrowLeft className="w-6 h-6" />
             </Link>
             <h1 className="text-2xl font-bold text-gray-900">Finalizar Compra</h1>
          </div>

          {/* Seller Badge */}
          {user?.role === 'seller' && (
            <div className="bg-brand-50 border border-brand-200 text-brand-800 p-3 rounded-lg flex items-center gap-2 text-sm font-bold">
                <Check className="w-4 h-4" /> Venda vinculada ao vendedor: {user.name}
            </div>
          )}

          {/* Step 1: Identification */}
          <div className={`bg-white rounded-xl p-6 shadow-sm border ${step === 1 ? 'border-brand-500 ring-1 ring-brand-500' : 'border-gray-100'}`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm">1</span>
                Identificação
              </h2>
              {step > 1 && <button onClick={() => setStep(1)} className="text-sm text-brand-600 hover:underline">Editar</button>}
            </div>

            {step === 1 && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Telefone (WhatsApp)</label>
                        <input
                            type="tel"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                            value={formData.phone}
                            onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CPF (Opcional)</label>
                        <input
                            type="text"
                            placeholder="Para Nota Fiscal"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                            value={formData.cpf}
                            onChange={e => setFormData({...formData, cpf: e.target.value})}
                        />
                    </div>
                </div>
                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleNext}
                    disabled={!formData.name || !formData.phone}
                    className="bg-brand-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-brand-700 disabled:opacity-50 flex items-center gap-2"
                  >
                    Próximo <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
             {step > 1 && <p className="text-gray-600 pl-8">{formData.name} - {formData.phone}</p>}
          </div>

          {/* Step 2: Delivery */}
          <div className={`bg-white rounded-xl p-6 shadow-sm border ${step === 2 ? 'border-brand-500 ring-1 ring-brand-500' : 'border-gray-100'}`}>
             <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm">2</span>
                Entrega
              </h2>
              {step > 2 && <button onClick={() => setStep(2)} className="text-sm text-brand-600 hover:underline">Editar</button>}
            </div>

            {step === 2 && (
              <div className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setFormData({...formData, deliveryMethod: 'delivery'})}
                    className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${formData.deliveryMethod === 'delivery' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-gray-200 hover:border-brand-200'}`}
                  >
                    <Truck className="w-6 h-6" />
                    <span className="font-bold">Entrega</span>
                  </button>
                  <button
                    onClick={() => setFormData({...formData, deliveryMethod: 'pickup'})}
                    className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${formData.deliveryMethod === 'pickup' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-gray-200 hover:border-brand-200'}`}
                  >
                    <MapPin className="w-6 h-6" />
                    <span className="font-bold">Retirar</span>
                  </button>
                </div>

                {formData.deliveryMethod === 'delivery' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                    <input
                        placeholder="CEP"
                        className="p-3 border rounded-lg w-full"
                        value={formData.address.zip}
                        onChange={e => setFormData({...formData, address: {...formData.address, zip: e.target.value}})}
                    />
                    <input
                        placeholder="Bairro"
                        className="p-3 border rounded-lg w-full"
                        value={formData.address.district}
                        onChange={e => setFormData({...formData, address: {...formData.address, district: e.target.value}})}
                    />
                    <input
                        placeholder="Rua / Avenida"
                        className="p-3 border rounded-lg w-full md:col-span-2"
                        value={formData.address.street}
                        onChange={e => setFormData({...formData, address: {...formData.address, street: e.target.value}})}
                    />
                    <input
                        placeholder="Número / Compl."
                        className="p-3 border rounded-lg w-full"
                        value={formData.address.number}
                        onChange={e => setFormData({...formData, address: {...formData.address, number: e.target.value}})}
                    />
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  <button onClick={handleBack} className="text-gray-500 hover:text-gray-800">Voltar</button>
                  <button
                    onClick={handleNext}
                    disabled={formData.deliveryMethod === 'delivery' && (!formData.address.street || !formData.address.number)}
                    className="bg-brand-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-brand-700 disabled:opacity-50 flex items-center gap-2"
                  >
                    Próximo <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
             {step > 2 && <p className="text-gray-600 pl-8">{formData.deliveryMethod === 'pickup' ? 'Retirada na Loja' : `${formData.address.street}, ${formData.address.number}`}</p>}
          </div>

          {/* Step 3: Payment */}
          <div className={`bg-white rounded-xl p-6 shadow-sm border ${step === 3 ? 'border-brand-500 ring-1 ring-brand-500' : 'border-gray-100'}`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm">3</span>
                Pagamento
              </h2>
            </div>

            {step === 3 && (
              <div className="space-y-4 animate-fade-in">
                <div className="space-y-2">
                   {/* Dynamically render gateways */}
                   {settings?.paymentGateways.pix.enabled && (
                    <PaymentOption id="pix" label="Pix" icon={<div className="w-5 h-5 bg-teal-500 rounded-sm" />} selected={formData.paymentMethod} onSelect={(id) => setFormData({...formData, paymentMethod: id as any})} />
                   )}
                   {settings?.paymentGateways.mercadopago.enabled && (
                    <PaymentOption id="credit_card" label="Cartão de Crédito (MP)" icon={<CreditCard className="w-5 h-5 text-blue-500" />} selected={formData.paymentMethod} onSelect={(id) => setFormData({...formData, paymentMethod: id as any})} />
                   )}
                   <PaymentOption id="cash" label="Dinheiro na Entrega" icon={<Banknote className="w-5 h-5 text-green-600" />} selected={formData.paymentMethod} onSelect={(id) => setFormData({...formData, paymentMethod: id as any})} />
                   {settings?.paymentGateways.crypto.enabled && (
                    <PaymentOption id="crypto" label={`Cripto (${settings.cryptoNetwork})`} icon={<Bitcoin className="w-5 h-5 text-yellow-500" />} selected={formData.paymentMethod} onSelect={(id) => setFormData({...formData, paymentMethod: id as any})} />
                   )}
                </div>

                {/* Crypto Special UI */}
                {formData.paymentMethod === 'crypto' && settings && (
                  <div className="bg-gray-900 text-white p-6 rounded-xl mt-4 space-y-4">
                    <div className="flex items-center gap-2 text-yellow-400">
                      <Wallet className="w-5 h-5" />
                      <span className="font-bold">Pagamento via Crypto</span>
                    </div>
                    <p className="text-sm text-gray-400">Envie o valor exato para o endereço abaixo.</p>

                    <div className="bg-white p-4 rounded-lg flex justify-center">
                       <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${settings.cryptoWallet}`} alt="QR Code" className="w-32 h-32" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase">Endereço da Carteira ({settings.cryptoNetwork})</p>
                      <div className="bg-gray-800 p-3 rounded font-mono text-xs break-all text-gray-300">
                        {settings.cryptoWallet}
                      </div>
                    </div>

                    <div className="pt-2">
                       {formData.cryptoProofUploaded ? (
                         <div className="flex items-center gap-2 text-green-400">
                           <Check className="w-5 h-5" />
                           <span>Comprovante enviado!</span>
                         </div>
                       ) : (
                         <button
                           onClick={() => setFormData({...formData, cryptoProofUploaded: true})}
                           className="w-full border border-gray-600 hover:bg-gray-800 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
                         >
                           <UploadCloud className="w-5 h-5" />
                           Já enviei o comprovante
                         </button>
                       )}
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-6 border-t mt-6">
                  <button onClick={handleBack} className="text-gray-500 hover:text-gray-800">Voltar</button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading || (formData.paymentMethod === 'crypto' && !formData.cryptoProofUploaded)}
                    className="bg-brand-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {loading ? 'Processando...' : `Finalizar Pedido - R$ ${total.toFixed(2)}`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
           <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4">Resumo do Pedido</h3>
              <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div className="flex gap-2">
                      <span className="text-gray-500">{item.quantity}x</span>
                      <span className="text-gray-800 truncate max-w-[150px]">{item.name}</span>
                    </div>
                    <span className="font-medium">R$ {((item.promoPrice || item.price) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t pt-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>R$ {cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Frete</span>
                  {shippingCost === 0 ? (
                    <span className="text-green-600 font-medium">Grátis</span>
                  ) : (
                    <span>R$ {shippingCost?.toFixed(2)}</span>
                  )}
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-2 mt-2">
                  <span>Total</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

const PaymentOption = ({ id, label, icon, selected, onSelect }: any) => (
  <label className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${selected === id ? 'border-brand-500 bg-brand-50' : 'hover:bg-gray-50'}`}>
    <input
      type="radio"
      name="payment"
      className="text-brand-600 focus:ring-brand-500"
      checked={selected === id}
      onChange={() => onSelect(id)}
    />
    {icon}
    <span className="font-medium text-gray-800">{label}</span>
  </label>
);