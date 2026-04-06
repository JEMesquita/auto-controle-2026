import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Fuel, 
  Wrench, 
  CircleDollarSign, 
  Info, 
  Settings, 
  Plus, 
  ChevronRight, 
  AlertTriangle,
  Calendar,
  Gauge,
  Droplets,
  History,
  TrendingUp,
  ShieldCheck,
  Zap,
  Moon,
  Sun,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VehicleInfo, FuelLog, Expense, Maintenance } from './types';

// Components
const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const tabs = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Painel' },
    { id: 'fuel', icon: Fuel, label: 'Combustível' },
    { id: 'service', icon: Wrench, label: 'Serviço' },
    { id: 'costs', icon: CircleDollarSign, label: 'Custos' },
    { id: 'info', icon: Info, label: 'Info' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-gray-200 dark:border-slate-800 rounded-t-[24px] shadow-lg transition-colors">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center justify-center px-3 py-1.5 transition-all duration-300 ${
            activeTab === tab.id ? 'bg-[#1A237E] dark:bg-blue-600 text-white rounded-xl' : 'text-gray-500 dark:text-slate-400 hover:text-[#1A237E] dark:hover:text-blue-400'
          }`}
        >
          <tab.icon size={20} />
          <span className="text-[10px] font-medium uppercase mt-1">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = ({ vehicleName, theme, toggleTheme }: { vehicleName: string, theme: string, toggleTheme: () => void }) => (
  <header className="flex justify-between items-center w-full sticky top-0 z-40 bg-[#F9F9F9]/80 dark:bg-slate-900/80 backdrop-blur-md px-4 py-3 transition-colors">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=100" 
          alt="Car" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <h1 className="text-lg font-bold text-[#1A237E] dark:text-blue-400 tracking-tight">{vehicleName}</h1>
    </div>
    <div className="flex items-center gap-2">
      <button 
        onClick={toggleTheme}
        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 transition-colors text-gray-600 dark:text-slate-400"
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>
      <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 transition-colors">
        <Settings size={20} className="text-gray-600 dark:text-slate-400" />
      </button>
    </div>
  </header>
);

// Screens
const Dashboard = ({ vehicle, fuelLogs, expenses }: { vehicle: VehicleInfo | null, fuelLogs: FuelLog[], expenses: Expense[] }) => {
  const [insights, setInsights] = useState<any[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(false);

  const monthlyCost = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const avgEfficiency = 14.2; // Mocked for now

  const fetchInsights = async () => {
    setLoadingInsights(true);
    try {
      const res = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vehicle, fuelLogs, expenses })
      });
      const data = await res.json();
      setInsights(data.insights || []);
    } catch (error) {
      console.error('Erro ao buscar insights:', error);
    }
    setLoadingInsights(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="space-y-6 pb-24"
    >
      {/* Hero Card */}
      <div className="relative h-64 rounded-3xl overflow-hidden bg-[#1A237E] text-white p-8 flex flex-col justify-between shadow-xl">
        <img 
          src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30"
          alt="Car background"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10">
          <span className="text-[10px] font-medium tracking-widest uppercase opacity-70">Veículo Ativo</span>
          <h2 className="text-3xl font-black tracking-tighter">{vehicle?.name || 'Carregando...'}</h2>
        </div>
        <div className="relative z-10 flex items-end justify-between">
          <div>
            <p className="text-sm opacity-80">Odômetro Total</p>
            <p className="text-2xl font-bold">{vehicle?.odometer?.toLocaleString() || 0} km</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
            <span className="text-xs uppercase font-bold tracking-widest">Status: Ótimo</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
          <p className="text-gray-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Eficiência Média</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-[#1A237E] dark:text-blue-400">{avgEfficiency}</span>
            <span className="text-gray-500 dark:text-slate-400 font-medium">km/L</span>
          </div>
          <div className="mt-4 flex gap-4">
            <div>
              <span className="text-[10px] text-gray-400 dark:text-slate-500 uppercase font-bold">Melhor</span>
              <p className="text-sm font-bold text-green-600 dark:text-green-400">16.8 km/L</p>
            </div>
            <div>
              <span className="text-[10px] text-gray-400 dark:text-slate-500 uppercase font-bold">Pior</span>
              <p className="text-sm font-bold text-red-600 dark:text-red-400">11.4 km/L</p>
            </div>
          </div>
        </div>

        <div className="bg-[#1A237E] text-white rounded-3xl p-6 shadow-lg flex flex-col justify-between">
          <p className="text-white/70 text-xs font-bold uppercase tracking-widest">Custo Mensal</p>
          <div>
            <span className="text-3xl font-black">R$ {monthlyCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            <p className="text-white/60 text-xs mt-1">+12% vs mês anterior</p>
          </div>
        </div>
      </div>

      {/* Maintenance Widget */}
      <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30 rounded-3xl p-6 flex items-center justify-between transition-colors">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/50 rounded-2xl flex items-center justify-center text-orange-600 dark:text-orange-400">
            <Wrench size={24} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">Próxima Revisão</h3>
            <p className="text-sm text-gray-500 dark:text-slate-400">Troca de óleo em</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-black text-orange-600 dark:text-orange-400">1.200 km</p>
        </div>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 flex flex-col items-center text-center shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
          <Gauge size={24} className="text-[#1A237E] dark:text-blue-400 mb-2" />
          <p className="text-[10px] uppercase font-bold text-gray-400 dark:text-slate-500">Pressão Pneus</p>
          <p className="text-lg font-bold text-[#1A237E] dark:text-blue-400">32 PSI</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 flex flex-col items-center text-center shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
          <Zap size={24} className="text-[#1A237E] dark:text-blue-400 mb-2" />
          <p className="text-[10px] uppercase font-bold text-gray-400 dark:text-slate-500">Bateria</p>
          <p className="text-lg font-bold text-[#1A237E] dark:text-blue-400">12.6V</p>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-br from-[#1A237E] to-blue-800 rounded-3xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Zap size={20} className="text-yellow-400" />
            <h3 className="font-bold">Insights com IA</h3>
          </div>
          <button 
            onClick={fetchInsights}
            disabled={loadingInsights}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-xs font-bold transition-colors disabled:opacity-50"
          >
            {loadingInsights ? 'Analisando...' : 'Gerar Dicas'}
          </button>
        </div>
        
        {insights.length > 0 ? (
          <div className="space-y-3">
            {insights.map((insight, idx) => (
              <div key={idx} className="bg-white/10 p-4 rounded-2xl">
                <h4 className="font-bold text-sm text-yellow-300 mb-1">{insight.title}</h4>
                <p className="text-xs text-white/80 leading-relaxed">{insight.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-white/60">Clique no botão acima para receber dicas personalizadas sobre o seu veículo baseadas no seu histórico.</p>
        )}
      </div>
    </motion.div>
  );
};

const FuelLogs = ({ logs, onAdd, onDelete }: { logs: FuelLog[], onAdd: (log: any) => void, onDelete: (id: number) => void }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fuel_type: 'Gasolina',
    total_amount: '',
    odometer: '',
    liters: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pricePerLiter = Number(formData.total_amount) / Number(formData.liters);
    onAdd({
      date: new Date().toISOString(),
      fuel_type: formData.fuel_type,
      liters: Number(formData.liters),
      price_per_liter: pricePerLiter,
      total_amount: Number(formData.total_amount),
      odometer: Number(formData.odometer)
    });
    setShowForm(false);
    setFormData({ fuel_type: 'Gasolina', total_amount: '', odometer: '', liters: '' });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="space-y-6 pb-24"
    >
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Histórico de Abastecimento</h2>
          <p className="text-gray-500 dark:text-slate-400 text-sm">Registros detalhados de consumo</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-[#1A237E] dark:bg-blue-600 text-white p-3 rounded-2xl shadow-lg active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleSubmit}
            className="bg-gray-100 dark:bg-slate-800 rounded-3xl p-6 space-y-4 overflow-hidden transition-colors"
          >
            <h3 className="text-sm font-bold text-gray-600 dark:text-slate-300 uppercase tracking-wider">Novo Registro</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Tipo de Combustível</label>
                <select 
                  value={formData.fuel_type}
                  onChange={e => setFormData({...formData, fuel_type: e.target.value})}
                  className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                >
                  <option>Gasolina</option>
                  <option>Etanol</option>
                  <option>Diesel</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Litros</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={formData.liters}
                  onChange={e => setFormData({...formData, liters: e.target.value})}
                  placeholder="0.00"
                  className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Valor Total (R$)</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={formData.total_amount}
                  onChange={e => setFormData({...formData, total_amount: e.target.value})}
                  placeholder="0.00"
                  className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Odômetro (KM)</label>
                <input 
                  type="number" 
                  value={formData.odometer}
                  onChange={e => setFormData({...formData, odometer: e.target.value})}
                  placeholder="42.000"
                  className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                />
              </div>
            </div>
            <button type="submit" className="w-full bg-orange-500 text-white font-bold py-4 rounded-2xl shadow-lg active:scale-95 transition-all">
              Registrar Abastecimento
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {logs.map((log) => (
          <div key={log.id} className="bg-white dark:bg-slate-900 rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
            <div className="w-12 h-12 bg-gray-100 dark:bg-slate-800 flex flex-col items-center justify-center rounded-xl transition-colors">
              <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase">
                {new Date(log.date).toLocaleString('pt-BR', { month: 'short' }).toUpperCase()}
              </span>
              <span className="text-lg font-black text-gray-800 dark:text-white leading-tight">
                {new Date(log.date).getDate()}
              </span>
            </div>
            <div className="flex-grow grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase">Litros</span>
                <span className="text-sm font-bold dark:text-slate-200">{log.liters} L</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase">Preço/L</span>
                <span className="text-sm font-bold dark:text-slate-200">R$ {log.price_per_liter.toFixed(2)}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase">Total</span>
                <span className="text-sm font-black text-[#1A237E] dark:text-blue-400">R$ {log.total_amount.toFixed(2)}</span>
              </div>
              <div className="flex flex-col text-right md:text-left">
                <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase">Odômetro</span>
                <span className="text-sm font-bold dark:text-slate-200">{log.odometer.toLocaleString()} km</span>
              </div>
            </div>
            <button onClick={() => onDelete(log.id!)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors">
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const Costs = ({ expenses, onAdd, onDelete }: { expenses: Expense[], onAdd: (exp: any) => void, onDelete: (id: number) => void }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    category: 'IPVA',
    amount: '',
    due_date: '',
    description: ''
  });

  const totalYearly = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      date: new Date().toISOString(),
      category: formData.category,
      description: formData.description || formData.category,
      amount: Number(formData.amount),
      due_date: formData.due_date,
      status: 'pending'
    });
    setShowForm(false);
    setFormData({ category: 'IPVA', amount: '', due_date: '', description: '' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-24">
      {/* Hero Costs */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
        <p className="text-gray-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Total de Gastos Anuais</p>
        <div className="flex items-baseline gap-2">
          <span className="text-gray-400 dark:text-slate-500 text-xl font-medium">R$</span>
          <h2 className="text-5xl font-black tracking-tighter text-gray-900 dark:text-white">
            {totalYearly.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h2>
        </div>
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
          <div className="bg-gray-50 dark:bg-slate-800 px-4 py-2 rounded-full border border-gray-100 dark:border-slate-700 flex items-center gap-2 whitespace-nowrap transition-colors">
            <div className="w-2 h-2 rounded-full bg-[#1A237E] dark:bg-blue-400"></div>
            <span className="text-xs font-bold text-gray-700 dark:text-slate-300">IPVA PAGO</span>
          </div>
          <div className="bg-gray-50 dark:bg-slate-800 px-4 py-2 rounded-full border border-gray-100 dark:border-slate-700 flex items-center gap-2 whitespace-nowrap transition-colors">
            <div className="w-2 h-2 rounded-full bg-orange-500"></div>
            <span className="text-xs font-bold text-gray-700 dark:text-slate-300">1 MULTA PENDENTE</span>
          </div>
        </div>
      </div>

      {/* Upcoming Due */}
      <div className="bg-[#380b00] dark:bg-red-950 text-white rounded-3xl p-8 relative overflow-hidden transition-colors">
        <div className="relative z-10">
          <p className="text-orange-200 dark:text-orange-300/60 text-[10px] uppercase tracking-widest font-bold mb-1">Próximo Vencimento</p>
          <h3 className="text-2xl font-bold">Licenciamento</h3>
          <p className="text-orange-200/60 dark:text-orange-300/40 text-sm mt-1">Vence em 14 dias</p>
          <div className="mt-6">
            <span className="text-4xl font-black">R$ 145,00</span>
          </div>
        </div>
        <Calendar size={120} className="absolute -right-8 -bottom-8 text-white opacity-5 rotate-12" />
      </div>

      {/* Expense List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xl font-black text-gray-900 dark:text-white">Categorias de Gastos</h3>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="text-[#1A237E] dark:text-blue-400 font-bold text-sm flex items-center gap-1"
          >
            <Plus size={16} /> Adicionar
          </button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.form 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              onSubmit={handleSubmit}
              className="bg-gray-100 dark:bg-slate-800 rounded-3xl p-6 space-y-4 overflow-hidden transition-colors"
            >
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Categoria</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                >
                  <option>IPVA</option>
                  <option>Licenciamento</option>
                  <option>Seguro</option>
                  <option>Multas</option>
                  <option>Estacionamento</option>
                  <option>Manutenção</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Valor (R$)</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={formData.amount}
                  onChange={e => setFormData({...formData, amount: e.target.value})}
                  placeholder="0.00"
                  className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Data de Vencimento</label>
                <input 
                  type="date" 
                  value={formData.due_date}
                  onChange={e => setFormData({...formData, due_date: e.target.value})}
                  className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                />
              </div>
              <button type="submit" className="w-full bg-[#1A237E] dark:bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg active:scale-95 transition-all">
                Salvar Despesa
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="space-y-2">
          {expenses.map(exp => (
            <div key={exp.id} className="bg-white dark:bg-slate-900 rounded-2xl p-4 flex items-center justify-between shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-[#1A237E] dark:text-blue-400 transition-colors">
                  {exp.category === 'IPVA' ? <History size={20} /> : <CircleDollarSign size={20} />}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">{exp.category}</h4>
                  <p className="text-xs text-gray-400 dark:text-slate-500">{exp.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-black text-gray-900 dark:text-white">R$ {exp.amount.toFixed(2)}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    exp.status === 'paid' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                  }`}>
                    {exp.status === 'paid' ? 'Pago' : 'Pendente'}
                  </span>
                </div>
                <button onClick={() => onDelete(exp.id!)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors">
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const VehicleInfoScreen = ({ vehicle }: { vehicle: VehicleInfo | null }) => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-24">
      <div className="bg-gray-100 dark:bg-slate-800 rounded-3xl overflow-hidden relative min-h-[300px] transition-colors">
        <img 
          src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800" 
          className="w-full h-full object-cover"
          alt="Vehicle"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-6 left-6 right-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/20">
            <span className="text-[10px] font-bold uppercase text-gray-500 dark:text-slate-400 block mb-1">Valor de Mercado (FIPE)</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-gray-900 dark:text-white">R$ 115.250</span>
              <span className="text-green-600 dark:text-green-400 font-bold text-sm">+2.4% este mês</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-black text-gray-900 dark:text-white px-2">Especificações Técnicas</h3>
        <div className="grid grid-cols-1 gap-3">
          {[
            { label: 'Marca', value: vehicle?.brand, icon: ShieldCheck },
            { label: 'Modelo', value: vehicle?.model, icon: TrendingUp },
            { label: 'Motor', value: vehicle?.engine, icon: Droplets },
            { label: 'Combustível', value: vehicle?.fuel_type, icon: Fuel },
          ].map((spec, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
              <div className="flex items-center gap-3">
                <spec.icon size={18} className="text-orange-500" />
                <span className="text-sm font-medium text-gray-500 dark:text-slate-400">{spec.label}</span>
              </div>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#1A237E] text-white p-8 rounded-3xl space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck size={24} className="text-orange-400" />
          <h4 className="font-bold text-lg">Segurança em Primeiro Lugar</h4>
        </div>
        <p className="text-white/70 text-sm leading-relaxed">
          Equipado com Honda Sensing™ - uma suíte de tecnologias de segurança e assistência ao condutor.
        </p>
      </div>
    </motion.div>
  );
};

const MaintenanceScreen = ({ logs, onAdd }: { logs: Maintenance[], onAdd: (log: any) => void }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    service_type: 'Troca de Óleo',
    mileage: '',
    cost: '',
    next_service_mileage: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      date: formData.date,
      service_type: formData.service_type,
      mileage: Number(formData.mileage),
      cost: Number(formData.cost),
      next_service_mileage: Number(formData.next_service_mileage)
    });
    setShowForm(false);
    setFormData({ 
      service_type: 'Troca de Óleo', 
      mileage: '', 
      cost: '', 
      next_service_mileage: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-24">
      {/* Oil Life Widget */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-slate-800 flex flex-col items-center justify-center relative overflow-hidden transition-colors">
        <div className="absolute top-6 left-8">
          <span className="text-gray-500 dark:text-slate-400 font-bold text-sm uppercase tracking-widest">Vida do Óleo</span>
        </div>
        <div className="relative w-48 h-24 overflow-hidden mt-8">
          <div className="absolute w-48 h-48 rounded-full border-[16px] border-gray-100 dark:border-slate-800"></div>
          <div className="absolute w-48 h-48 rounded-full border-[16px] border-orange-500" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)', transform: 'rotate(144deg)' }}></div>
        </div>
        <div className="text-center -mt-4">
          <div className="text-5xl font-black tracking-tighter text-gray-900 dark:text-white">80%</div>
          <div className="text-gray-500 dark:text-slate-400 font-medium mt-1">Condição Excelente</div>
        </div>
      </div>

      <div className="flex items-end justify-between px-2">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Histórico de Serviços</h2>
          <p className="text-gray-500 dark:text-slate-400 text-sm">Manutenções realizadas no veículo</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-[#1A237E] dark:bg-blue-600 text-white p-3 rounded-2xl shadow-lg active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleSubmit}
            className="bg-gray-100 dark:bg-slate-800 rounded-3xl p-6 space-y-4 overflow-hidden transition-colors"
          >
            <h3 className="text-sm font-bold text-gray-600 dark:text-slate-300 uppercase tracking-wider">Novo Serviço</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Tipo de Serviço</label>
                <input 
                  type="text" 
                  value={formData.service_type}
                  onChange={e => setFormData({...formData, service_type: e.target.value})}
                  placeholder="Ex: Troca de Óleo"
                  className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Data</label>
                  <input 
                    type="date" 
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Custo (R$)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={formData.cost}
                    onChange={e => setFormData({...formData, cost: e.target.value})}
                    placeholder="0.00"
                    className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">KM Atual</label>
                  <input 
                    type="number" 
                    value={formData.mileage}
                    onChange={e => setFormData({...formData, mileage: e.target.value})}
                    placeholder="0"
                    className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase ml-1">Próxima KM</label>
                  <input 
                    type="number" 
                    value={formData.next_service_mileage}
                    onChange={e => setFormData({...formData, next_service_mileage: e.target.value})}
                    placeholder="0"
                    className="w-full bg-white dark:bg-slate-700 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-[#1A237E]/20 dark:text-white transition-colors"
                  />
                </div>
              </div>
            </div>
            <button type="submit" className="w-full bg-orange-500 text-white font-bold py-4 rounded-2xl shadow-lg active:scale-95 transition-all">
              Registrar Manutenção
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {logs.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl text-center border border-dashed border-gray-200 dark:border-slate-800">
            <Wrench size={40} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 dark:text-slate-400 text-sm">Nenhum registro de manutenção encontrado.</p>
          </div>
        ) : (
          logs.map((item, index) => (
            <div key={item.id || index} className="bg-white dark:bg-slate-900 p-5 rounded-2xl flex items-center justify-between shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-slate-800 flex items-center justify-center font-bold text-gray-400 dark:text-slate-500 transition-colors">
                  {(logs.length - index).toString().padStart(2, '0')}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">{item.service_type}</h4>
                  <div className="flex gap-4 mt-1">
                    <span className="text-xs text-gray-400 dark:text-slate-500">{new Date(item.date).toLocaleDateString('pt-BR')}</span>
                    <span className="text-xs text-gray-400 dark:text-slate-500">KM: {item.mileage.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${item.cost === 0 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'}`}>
                  {item.cost === 0 ? 'Cortesia' : `R$ ${item.cost.toFixed(2)}`}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="bg-[#1A237E] dark:bg-blue-900 p-6 rounded-3xl text-white relative overflow-hidden transition-colors">
        <h2 className="text-2xl font-bold leading-tight">Agendar<br/>Manutenção</h2>
        <p className="text-white/60 dark:text-blue-200/60 mt-2 text-sm max-w-[200px]">Reserve seu próximo serviço na sua concessionária preferida.</p>
        <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg">
          Encontrar Centro de Serviço
        </button>
        <Calendar size={100} className="absolute -right-4 -bottom-4 text-white opacity-5 rotate-12" />
      </div>
    </motion.div>
  );
};

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#1A237E] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#8690ee_1px,transparent_1px),linear-gradient(to_bottom,#8690ee_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <h1 className="text-white font-black text-5xl md:text-6xl uppercase tracking-tighter mb-4">
          AUTO_CTR_2026
        </h1>
        <p className="text-blue-200 font-medium tracking-[0.3em] text-xs uppercase opacity-80">
          Orquestração de Frota de Precisão
        </p>
      </motion.div>
      <div className="absolute bottom-16 flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-2 border-blue-400/20 rounded-full flex items-center justify-center">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-full border-t-2 border-orange-500 rounded-full"
          />
        </div>
        <span className="text-blue-200 text-[10px] uppercase tracking-widest opacity-60">Iniciando Módulos...</span>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [vehicle, setVehicle] = useState<VehicleInfo | null>(null);
  const [fuelLogs, setFuelLogs] = useState<FuelLog[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [maintenanceLogs, setMaintenanceLogs] = useState<Maintenance[]>([]);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [vRes, fRes, eRes, mRes] = await Promise.all([
        fetch('/api/vehicle'),
        fetch('/api/fuel-logs'),
        fetch('/api/expenses'),
        fetch('/api/maintenance')
      ]);
      setVehicle(await vRes.json());
      setFuelLogs(await fRes.json());
      setExpenses(await eRes.json());
      setMaintenanceLogs(await mRes.json());
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    }
  };

  const addFuelLog = async (log: any) => {
    await fetch('/api/fuel-logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(log)
    });
    fetchData();
  };

  const addExpense = async (exp: any) => {
    await fetch('/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(exp)
    });
    fetchData();
  };

  const addMaintenanceLog = async (log: any) => {
    await fetch('/api/maintenance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(log)
    });
    fetchData();
  };

  const deleteFuelLog = async (id: number) => {
    await fetch(`/api/fuel-logs/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const deleteExpense = async (id: number) => {
    await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
    fetchData();
  };

  if (loading) return <SplashScreen onFinish={() => setLoading(false)} />;

  return (
    <div className="min-h-screen max-w-md mx-auto bg-[#F9F9F9] dark:bg-slate-950 relative transition-colors">
      <Header 
        vehicleName={vehicle?.name || 'Honda Civic 2024'} 
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <main className="px-4 pt-4">
        {activeTab === 'dashboard' && <Dashboard vehicle={vehicle} fuelLogs={fuelLogs} expenses={expenses} />}
        {activeTab === 'fuel' && <FuelLogs logs={fuelLogs} onAdd={addFuelLog} onDelete={deleteFuelLog} />}
        {activeTab === 'costs' && <Costs expenses={expenses} onAdd={addExpense} onDelete={deleteExpense} />}
        {activeTab === 'info' && <VehicleInfoScreen vehicle={vehicle} />}
        {activeTab === 'service' && <MaintenanceScreen logs={maintenanceLogs} onAdd={addMaintenanceLog} />}
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
