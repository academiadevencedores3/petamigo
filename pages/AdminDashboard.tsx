import React, { useEffect, useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Product, Category, Seller, StoreSettings, Order } from '../types';
import { 
  LayoutDashboard, Package, Users, Settings, Plus, Edit2, Trash2, 
  Save, X, Image as ImageIcon, UploadCloud, DollarSign, CreditCard, Link as LinkIcon,
  TrendingUp, ShoppingBag, PieChart, Activity
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'sales' | 'products' | 'categories' | 'sellers' | 'settings'>('sales');
  const [loading, setLoading] = useState(true);

  // Data State
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  // Edit/Create State
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [imageInputMode, setImageInputMode] = useState<'file' | 'url'>('file');
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [editingSeller, setEditingSeller] = useState<Partial<Seller> | null>(null);

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/login');
      return;
    }
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    const [p, c, s, st, o] = await Promise.all([
      api.getProducts(),
      api.getCategories(),
      api.getSellers(),
      api.getStoreSettings(),
      api.getOrders()
    ]);
    setProducts(p);
    setCategories(c);
    setSellers(s);
    setSettings(st);
    setOrders(o);
    setLoading(false);
  };

  // --- Statistics Calculation ---
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
    const totalOrders = orders.length;
    
    // Group by Seller
    const salesBySeller = orders.reduce((acc: Record<string, { name: string, total: number, count: number }>, order) => {
        const key = order.sellerName || 'Loja Online';
        if (!acc[key]) acc[key] = { name: key, total: 0, count: 0 };
        acc[key].total += order.total;
        acc[key].count += 1;
        return acc;
    }, {});
    
    // Group by Payment
    const salesByPayment = orders.reduce((acc: Record<string, number>, order) => {
        const key = order.payment.method;
        if (!acc[key]) acc[key] = 0;
        acc[key] += 1;
        return acc;
    }, {});

    return {
        totalRevenue,
        totalOrders,
        salesBySeller: Object.values(salesBySeller).sort((a, b) => b.total - a.total),
        salesByPayment: Object.entries(salesByPayment).sort((a, b) => b[1] - a[1])
    };
  }, [orders]);

  // --- Handlers ---

  // Image Upload Simulation (Base64)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingProduct) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProduct({ ...editingProduct, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // Products
  const saveProduct = async () => {
    if (!editingProduct?.name || !editingProduct.price) return;
    const prod: Product = {
      id: editingProduct.id || Date.now().toString(),
      name: editingProduct.name,
      price: Number(editingProduct.price),
      promoPrice: editingProduct.promoPrice ? Number(editingProduct.promoPrice) : undefined,
      image: editingProduct.image || 'https://via.placeholder.com/400',
      category: editingProduct.category || 'others',
      stock: Number(editingProduct.stock || 0),
      rating: editingProduct.rating || 5
    };
    await api.saveProduct(prod);
    setEditingProduct(null);
    loadData();
  };
  const deleteProduct = async (id: string) => {
    if(confirm('Tem certeza?')) {
        await api.deleteProduct(id);
        loadData();
    }
  };

  // Categories
  const saveCategory = async () => {
    if (!editingCategory?.name) return;
    const cat: Category = {
      id: editingCategory.id || Date.now().toString(),
      name: editingCategory.name,
      slug: editingCategory.slug || editingCategory.name.toLowerCase().replace(/\s+/g, '-')
    };
    await api.saveCategory(cat);
    setEditingCategory(null);
    loadData();
  };
  const deleteCategory = async (id: string) => {
      if(confirm('Tem certeza?')) {
        await api.deleteCategory(id);
        loadData();
      }
  };

  // Sellers
  const saveSeller = async () => {
    if (!editingSeller?.name || !editingSeller.username) return;
    const seller: Seller = {
      id: editingSeller.id || Date.now().toString(),
      name: editingSeller.name,
      username: editingSeller.username,
      password: editingSeller.password || '1234'
    };
    await api.saveSeller(seller);
    setEditingSeller(null);
    loadData();
  };
  const deleteSeller = async (id: string) => {
     if(confirm('Tem certeza?')) {
        await api.deleteSeller(id);
        loadData();
     }
  };

  // Settings
  const saveSettings = async () => {
    if (settings) {
      await api.saveStoreSettings(settings);
      alert('Configurações salvas!');
    }
  };

  if (loading) return <div className="p-10 text-center">Carregando painel...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <LayoutDashboard className="text-brand-600" />
            <h1 className="text-xl font-bold text-gray-800">Painel Administrativo</h1>
        </div>
        <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">Olá, {user?.name}</span>
            <button onClick={logout} className="text-red-500 hover:text-red-700 text-sm font-bold">Sair</button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 p-4 hidden md:block overflow-y-auto">
          <nav className="space-y-2">
            <SidebarItem active={activeTab === 'sales'} onClick={() => setActiveTab('sales')} icon={<TrendingUp />} label="Vendas & Relatórios" />
            <SidebarItem active={activeTab === 'products'} onClick={() => setActiveTab('products')} icon={<Package />} label="Produtos" />
            <SidebarItem active={activeTab === 'categories'} onClick={() => setActiveTab('categories')} icon={<LayoutDashboard />} label="Categorias" />
            <SidebarItem active={activeTab === 'sellers'} onClick={() => setActiveTab('sellers')} icon={<Users />} label="Vendedores" />
            <SidebarItem active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<Settings />} label="Pagamentos & Config" />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          
          {/* --- SALES REPORTS TAB --- */}
          {activeTab === 'sales' && (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Relatórios de Vendas</h2>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-100 flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Receita Total</p>
                            <h3 className="text-3xl font-black text-gray-800">R$ {stats.totalRevenue.toFixed(2)}</h3>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                            <DollarSign className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-100 flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Total de Pedidos</p>
                            <h3 className="text-3xl font-black text-gray-800">{stats.totalOrders}</h3>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                            <ShoppingBag className="w-6 h-6" />
                        </div>
                    </div>
                     <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-100 flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Ticket Médio</p>
                            <h3 className="text-3xl font-black text-gray-800">
                                R$ {stats.totalOrders > 0 ? (stats.totalRevenue / stats.totalOrders).toFixed(2) : '0.00'}
                            </h3>
                        </div>
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                            <Activity className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Ranking Vendedores */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <Users className="w-5 h-5 text-brand-600" /> Performance de Vendedores
                        </h3>
                        <div className="space-y-4">
                            {stats.salesBySeller.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">Nenhuma venda registrada.</p>
                            ) : (
                                stats.salesBySeller.map((item, index) => {
                                    const percentage = (item.total / stats.totalRevenue) * 100;
                                    return (
                                        <div key={item.name}>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="font-medium text-gray-700">{index + 1}. {item.name}</span>
                                                <span className="text-gray-900 font-bold">R$ {item.total.toFixed(2)} ({item.count} un)</span>
                                            </div>
                                            <div className="w-full bg-gray-100 rounded-full h-2.5">
                                                <div 
                                                    className="bg-brand-500 h-2.5 rounded-full transition-all duration-500" 
                                                    style={{ width: `${percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* Pagamento Mais Usado */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-brand-600" /> Formas de Pagamento
                        </h3>
                        <div className="space-y-3">
                             {stats.salesByPayment.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">Sem dados.</p>
                            ) : (
                                stats.salesByPayment.map(([method, count]) => {
                                    const percentage = (count / stats.totalOrders) * 100;
                                    return (
                                        <div key={method} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                                                <span className="capitalize text-gray-700 font-medium">{method.replace('_', ' ')}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold">{count}</span>
                                                <span className="text-xs text-gray-400">({percentage.toFixed(0)}%)</span>
                                            </div>
                                        </div>
                                    )
                                })
                            )}
                        </div>
                    </div>
                </div>

                {/* Lista de Pedidos */}
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="p-4 border-b bg-gray-50">
                        <h3 className="font-bold text-gray-800">Histórico de Pedidos</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b text-sm text-gray-500">
                                    <th className="p-4 font-medium">ID</th>
                                    <th className="p-4 font-medium">Data</th>
                                    <th className="p-4 font-medium">Cliente</th>
                                    <th className="p-4 font-medium">Vendedor</th>
                                    <th className="p-4 font-medium">Pagamento</th>
                                    <th className="p-4 font-medium text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y text-sm">
                                {orders.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="p-8 text-center text-gray-500">
                                            Nenhum pedido encontrado.
                                        </td>
                                    </tr>
                                ) : (
                                    [...orders].reverse().map(order => (
                                        <tr key={order.id} className="hover:bg-gray-50">
                                            <td className="p-4 font-mono text-xs">{order.id}</td>
                                            <td className="p-4 text-gray-500">{new Date(order.date || Date.now()).toLocaleDateString()}</td>
                                            <td className="p-4 font-medium">{order.customer.name}</td>
                                            <td className="p-4">
                                                {order.sellerName ? (
                                                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">{order.sellerName}</span>
                                                ) : (
                                                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">Loja Online</span>
                                                )}
                                            </td>
                                            <td className="p-4 capitalize">{order.payment.method.replace('_', ' ')}</td>
                                            <td className="p-4 text-right font-bold text-gray-800">R$ {order.total.toFixed(2)}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
          )}

          {/* --- PRODUCTS TAB --- */}
          {activeTab === 'products' && (
            <div>
              <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Gerenciar Produtos</h2>
                <button 
                  onClick={() => {
                    setEditingProduct({});
                    setImageInputMode('file');
                  }}
                  className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700"
                >
                  <Plus className="w-4 h-4" /> Novo Produto
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="p-4 text-sm font-semibold text-gray-600">Imagem</th>
                      <th className="p-4 text-sm font-semibold text-gray-600">Nome</th>
                      <th className="p-4 text-sm font-semibold text-gray-600">Preço</th>
                      <th className="p-4 text-sm font-semibold text-gray-600">Estoque</th>
                      <th className="p-4 text-sm font-semibold text-gray-600">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="p-4"><img src={p.image} className="w-10 h-10 rounded object-cover" alt="" /></td>
                        <td className="p-4 font-medium">{p.name}</td>
                        <td className="p-4">
                            R$ {p.price.toFixed(2)}
                            {p.promoPrice && <span className="text-xs text-green-600 ml-2">Promo: R$ {p.promoPrice}</span>}
                        </td>
                        <td className="p-4">{p.stock}</td>
                        <td className="p-4 flex gap-2">
                          <button onClick={() => { setEditingProduct(p); setImageInputMode('file'); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit2 className="w-4 h-4" /></button>
                          <button onClick={() => deleteProduct(p.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* --- CATEGORIES TAB --- */}
          {activeTab === 'categories' && (
            <div>
              <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Categorias</h2>
                <button onClick={() => setEditingCategory({})} className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Nova Categoria
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 {categories.map(cat => (
                   <div key={cat.id} className="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center">
                      <div>
                        <h3 className="font-bold">{cat.name}</h3>
                        <p className="text-xs text-gray-400">/{cat.slug}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditingCategory(cat)} className="text-blue-600"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => deleteCategory(cat.id)} className="text-red-600"><Trash2 className="w-4 h-4" /></button>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          )}

           {/* --- SELLERS TAB --- */}
           {activeTab === 'sellers' && (
            <div>
              <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Vendedores</h2>
                <button onClick={() => setEditingSeller({})} className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Novo Vendedor
                </button>
              </div>
              <div className="bg-white rounded-xl shadow-sm border p-4">
                 <div className="grid gap-4">
                    {sellers.map(s => (
                        <div key={s.id} className="flex items-center justify-between p-3 border rounded-lg bg-gray-50">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-brand-200 rounded-full flex items-center justify-center text-brand-800 font-bold">
                                    {s.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">{s.name}</h3>
                                    <p className="text-xs text-gray-500">@{s.username} • Senha: {s.password}</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => setEditingSeller(s)} className="p-2 text-blue-600 hover:bg-white rounded border border-transparent hover:border-gray-200"><Edit2 className="w-4 h-4" /></button>
                                <button onClick={() => deleteSeller(s.id)} className="p-2 text-red-600 hover:bg-white rounded border border-transparent hover:border-gray-200"><Trash2 className="w-4 h-4" /></button>
                            </div>
                        </div>
                    ))}
                 </div>
              </div>
            </div>
          )}

          {/* --- SETTINGS TAB --- */}
          {activeTab === 'settings' && settings && (
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Configurações de Pagamento</h2>
              <div className="space-y-6">
                
                {/* Gateways */}
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5" /> Gateways de Pagamento</h3>
                  <div className="grid gap-4">
                     {['mercadopago', 'stripe', 'asaas', 'pagarme'].map((gw) => (
                       <div key={gw} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                          <span className="capitalize font-medium">{gw}</span>
                          <div className="flex items-center gap-3">
                             <input 
                                placeholder="API Key" 
                                className="border rounded px-2 py-1 text-sm w-48"
                                value={settings.paymentGateways[gw as keyof typeof settings.paymentGateways]?.apiKey || ''}
                                onChange={(e) => {
                                    const newSettings = {...settings};
                                    (newSettings.paymentGateways as any)[gw].apiKey = e.target.value;
                                    setSettings(newSettings);
                                }}
                             />
                             <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" 
                                    checked={(settings.paymentGateways as any)[gw].enabled}
                                    onChange={(e) => {
                                        const newSettings = {...settings};
                                        (newSettings.paymentGateways as any)[gw].enabled = e.target.checked;
                                        setSettings(newSettings);
                                    }}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
                             </label>
                          </div>
                       </div>
                     ))}
                  </div>
                </div>

                {/* Pix & Crypto */}
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                   <h3 className="font-bold mb-4 flex items-center gap-2"><DollarSign className="w-5 h-5" /> Pix & Crypto</h3>
                   <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Chave Pix (Manual)</label>
                        <input 
                            className="w-full border rounded-lg p-2"
                            value={settings.paymentGateways.pix.key}
                            onChange={(e) => setSettings({...settings, paymentGateways: {...settings.paymentGateways, pix: {...settings.paymentGateways.pix, key: e.target.value}}})} 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Carteira USDT ({settings.cryptoNetwork})</label>
                        <input 
                            className="w-full border rounded-lg p-2 font-mono text-sm"
                            value={settings.cryptoWallet}
                            onChange={(e) => setSettings({...settings, cryptoWallet: e.target.value})} 
                        />
                      </div>
                   </div>
                </div>

                <button onClick={saveSettings} className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 shadow-lg">
                    Salvar Alterações
                </button>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* --- MODALS --- */}
      
      {/* Product Edit Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">{editingProduct.id ? 'Editar' : 'Novo'} Produto</h3>
                    <button onClick={() => setEditingProduct(null)}><X className="w-6 h-6" /></button>
                </div>
                
                {/* Image Section */}
                <div className="space-y-4">
                    {/* Image Input Toggle */}
                    <div className="flex p-1 bg-gray-100 rounded-lg">
                      <button 
                        onClick={() => setImageInputMode('file')}
                        className={`flex-1 py-2 text-sm font-bold rounded-md flex items-center justify-center gap-2 transition-all ${imageInputMode === 'file' ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
                      >
                        <UploadCloud className="w-4 h-4" /> Upload do Dispositivo
                      </button>
                      <button 
                        onClick={() => setImageInputMode('url')}
                        className={`flex-1 py-2 text-sm font-bold rounded-md flex items-center justify-center gap-2 transition-all ${imageInputMode === 'url' ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
                      >
                        <LinkIcon className="w-4 h-4" /> Link da Imagem
                      </button>
                    </div>

                    {imageInputMode === 'file' ? (
                      <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-4 cursor-pointer hover:bg-gray-50 relative bg-gray-50/50">
                          <input type="file" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                          <div className="text-center">
                                <UploadCloud className="w-8 h-8 mx-auto mb-2 text-brand-500" />
                                <span className="text-sm font-bold block text-gray-700">Clique para upload de imagem</span>
                                <span className="text-xs text-brand-600 font-bold mt-1 block bg-brand-50 py-1 px-2 rounded-full">Dimensão Recomendada: 800 x 800 pixels</span>
                                <span className="text-[10px] text-gray-400 mt-1 block">(JPG, PNG)</span>
                          </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">URL da Imagem</label>
                        <div className="flex gap-2">
                           <div className="relative flex-1">
                              <LinkIcon className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                              <input 
                                type="text" 
                                placeholder="https://exemplo.com/imagem.jpg" 
                                className="w-full pl-9 pr-3 py-2.5 border rounded-lg text-sm"
                                value={editingProduct.image?.startsWith('data:') ? '' : editingProduct.image || ''} 
                                onChange={(e) => setEditingProduct({...editingProduct, image: e.target.value})} 
                              />
                           </div>
                        </div>
                         <p className="text-xs text-gray-400 mt-1">Cole o link direto da imagem hospedada externamente.</p>
                      </div>
                    )}

                    {/* Preview Area (Common for both) */}
                    {editingProduct.image && (
                      <div className="flex justify-center bg-gray-100 p-2 rounded-lg border border-gray-200">
                        <img src={editingProduct.image} className="h-32 object-contain rounded-md" alt="Preview" />
                      </div>
                    )}

                    <input placeholder="Nome do Produto" className="w-full border p-3 rounded-lg" value={editingProduct.name || ''} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
                    
                    <div className="grid grid-cols-2 gap-4">
                        <input type="number" placeholder="Preço" className="border p-3 rounded-lg" value={editingProduct.price || ''} onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})} />
                        <input type="number" placeholder="Preço Promocional" className="border p-3 rounded-lg" value={editingProduct.promoPrice || ''} onChange={e => setEditingProduct({...editingProduct, promoPrice: Number(e.target.value)})} />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <select className="border p-3 rounded-lg" value={editingProduct.category || ''} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}>
                            <option value="">Selecione Categoria</option>
                            {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
                        </select>
                        <input type="number" placeholder="Estoque" className="border p-3 rounded-lg" value={editingProduct.stock || ''} onChange={e => setEditingProduct({...editingProduct, stock: Number(e.target.value)})} />
                    </div>
                    
                    <button onClick={saveProduct} className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors">Salvar Produto</button>
                </div>
            </div>
        </div>
      )}

      {/* Seller Edit Modal */}
      {editingSeller && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl w-full max-w-sm p-6">
                <h3 className="text-xl font-bold mb-4">{editingSeller.id ? 'Editar' : 'Novo'} Vendedor</h3>
                <div className="space-y-4">
                    <input placeholder="Nome" className="w-full border p-3 rounded-lg" value={editingSeller.name || ''} onChange={e => setEditingSeller({...editingSeller, name: e.target.value})} />
                    <input placeholder="Usuário (Login)" className="w-full border p-3 rounded-lg" value={editingSeller.username || ''} onChange={e => setEditingSeller({...editingSeller, username: e.target.value})} />
                    <input placeholder="Senha" type="text" className="w-full border p-3 rounded-lg" value={editingSeller.password || ''} onChange={e => setEditingSeller({...editingSeller, password: e.target.value})} />
                    <div className="flex gap-2">
                        <button onClick={() => setEditingSeller(null)} className="flex-1 bg-gray-200 py-3 rounded-xl font-bold">Cancelar</button>
                        <button onClick={saveSeller} className="flex-1 bg-brand-600 text-white py-3 rounded-xl font-bold">Salvar</button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Category Edit Modal */}
      {editingCategory && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl w-full max-w-sm p-6">
                <h3 className="text-xl font-bold mb-4">{editingCategory.id ? 'Editar' : 'Nova'} Categoria</h3>
                <div className="space-y-4">
                    <input placeholder="Nome" className="w-full border p-3 rounded-lg" value={editingCategory.name || ''} onChange={e => setEditingCategory({...editingCategory, name: e.target.value})} />
                    <div className="flex gap-2">
                        <button onClick={() => setEditingCategory(null)} className="flex-1 bg-gray-200 py-3 rounded-xl font-bold">Cancelar</button>
                        <button onClick={saveCategory} className="flex-1 bg-brand-600 text-white py-3 rounded-xl font-bold">Salvar</button>
                    </div>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active ? 'bg-brand-50 text-brand-600 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
  >
    {icon}
    <span>{label}</span>
  </button>
);