
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Wallet, 
  PieChart, 
  Bot, 
  Settings,
  PlusCircle,
  Menu,
  X,
  Plus
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onAddClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onAddClick }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
    <NavLink 
      to={to} 
      className={({ isActive }) => `
        flex items-center gap-3 px-4 py-3 rounded-lg transition-all
        ${isActive ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-500 hover:bg-gray-100'}
      `}
      onClick={() => setIsSidebarOpen(false)}
    >
      <Icon size={20} />
      <span>{label}</span>
    </NavLink>
  );

  return (
    <div className="flex min-h-screen bg-[#f8f9fa] text-[#202124]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-gray-200 bg-white p-4 sticky top-0 h-screen">
        <div className="flex items-center gap-2 px-4 mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">O</div>
          <h1 className="text-xl font-bold tracking-tight">Opennie</h1>
        </div>

        <button 
          onClick={onAddClick}
          className="mx-2 mb-6 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 active:scale-95"
        >
          <Plus size={20} />
          <span>New Record</span>
        </button>

        <nav className="flex-1 space-y-1">
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
          <NavItem to="/assets" icon={Wallet} label="Assets" />
          <NavItem to="/analytics" icon={PieChart} label="Analytics" />
          <NavItem to="/ai" icon={Bot} label="AI Advisor" />
        </nav>

        <div className="pt-4 border-t border-gray-100">
          <NavItem to="/settings" icon={Settings} label="Settings" />
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div className={`
        lg:hidden fixed top-0 left-0 bottom-0 w-72 bg-white z-50 transform transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-4 flex justify-between items-center border-b">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">O</div>
            <h1 className="text-xl font-bold">Opennie</h1>
          </div>
          <button onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
        </div>
        <nav className="p-4 space-y-2">
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
          <NavItem to="/assets" icon={Wallet} label="Assets" />
          <NavItem to="/analytics" icon={PieChart} label="Analytics" />
          <NavItem to="/ai" icon={Bot} label="AI Advisor" />
          <NavItem to="/settings" icon={Settings} label="Settings" />
        </nav>
      </div>

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 sticky top-0 z-30">
          <button onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24} />
          </button>
          <div className="font-bold text-lg">Opennie</div>
          <button 
            onClick={onAddClick}
            className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"
          >
            <Plus size={20} />
          </button>
        </header>

        <div className="p-4 lg:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>

        {/* Floating Action Button (Mobile) - Keep for visibility */}
        <button 
          onClick={onAddClick}
          className="lg:hidden fixed bottom-20 right-4 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center z-40 active:scale-95 transition-transform"
        >
          <PlusCircle size={28} />
        </button>

        {/* Bottom Nav (Mobile Only) */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center h-16 px-2 z-40">
          <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
            <LayoutDashboard size={20} />
            <span className="text-[10px]">Home</span>
          </NavLink>
          <NavLink to="/assets" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
            <Wallet size={20} />
            <span className="text-[10px]">Assets</span>
          </NavLink>
          <div className="w-10" /> {/* Space for FAB */}
          <NavLink to="/analytics" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
            <PieChart size={20} />
            <span className="text-[10px]">Charts</span>
          </NavLink>
          <NavLink to="/ai" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
            <Bot size={20} />
            <span className="text-[10px]">AI</span>
          </NavLink>
        </nav>
      </main>
    </div>
  );
};

export default Layout;
