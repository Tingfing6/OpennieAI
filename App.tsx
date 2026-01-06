
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import AIAssistant from './pages/AIAssistant';
import Assets from './pages/Assets';
import TransactionModal from './components/TransactionModal';
import { useFinance } from './hooks/useFinance';

const App: React.FC = () => {
  const { state, addTransaction } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <HashRouter>
      <Layout onAddClick={() => setIsModalOpen(true)}>
        <Routes>
          <Route path="/" element={<Dashboard state={state} />} />
          <Route path="/analytics" element={<Analytics state={state} />} />
          <Route path="/ai" element={<AIAssistant state={state} />} />
          <Route path="/assets" element={<Assets state={state} />} />
          <Route path="/settings" element={<div className="p-8 text-center text-gray-500">Settings coming soon...</div>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        categories={state.categories}
        accounts={state.accounts}
        onAdd={addTransaction}
      />
    </HashRouter>
  );
};

export default App;
