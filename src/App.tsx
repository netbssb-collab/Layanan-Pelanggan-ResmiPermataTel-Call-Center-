import { useState } from 'react';
import { Header } from './components/Header';
import { TransferDiagnostic } from './components/TransferDiagnostic';
import { SecurityChecker } from './components/SecurityChecker';
import { AIAssistant } from './components/AIAssistant';
import { ComplaintForm } from './components/ComplaintForm';
import { TransferGuide } from './components/TransferGuide';
import { Footer } from './components/Footer';
import { PendingTransferData } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('diagnostic');
  const [complaintInitialData, setComplaintInitialData] = useState<PendingTransferData | null>(null);

  const handleProceedToComplaint = (data: PendingTransferData) => {
    setComplaintInitialData(data);
    setActiveTab('complaint');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Navbar & Emergency Call Center Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'diagnostic' && (
          <TransferDiagnostic onProceedToComplaint={handleProceedToComplaint} />
        )}

        {activeTab === 'security' && (
          <SecurityChecker />
        )}

        {activeTab === 'ai-assistant' && (
          <AIAssistant />
        )}

        {activeTab === 'complaint' && (
          <ComplaintForm initialData={complaintInitialData} />
        )}

        {activeTab === 'guide' && (
          <TransferGuide />
        )}
      </main>

      {/* Official Footer */}
      <Footer />
    </div>
  );
}
