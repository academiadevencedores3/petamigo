import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserCircle, Lock, ArrowRight } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<'admin' | 'seller'>('seller');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(username, password, role);
    if (success) {
      if (role === 'admin') navigate('/admin/dashboard');
      else navigate('/'); // Vendedor vai pra home vender
    } else {
      setError('Credenciais inválidas.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
            {role === 'admin' ? <ShieldCheck className="w-8 h-8 text-brand-600" /> : <UserCircle className="w-8 h-8 text-brand-600" />}
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Acesso Restrito</h2>
          <p className="text-gray-500 text-sm">Faça login para continuar</p>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
          <button
            onClick={() => setRole('seller')}
            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${role === 'seller' ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Vendedor
          </button>
          <button
            onClick={() => setRole('admin')}
            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${role === 'admin' ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Administrador
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {role === 'admin' ? 'Usuário Admin' : 'Nome do Vendedor'}
            </label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              placeholder={role === 'admin' ? 'admin' : 'Ex: Luciana'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                placeholder="••••••"
              />
              <Lock className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200 flex items-center justify-center gap-2"
          >
            Entrar <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};