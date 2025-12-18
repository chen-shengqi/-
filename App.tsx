
import React, { useState } from 'react';
import { UserRole } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import QuestionBank from './views/QuestionBank';
import ExamManagement from './views/ExamManagement';
import LiveScoring from './views/LiveScoring';
import CommandCenter from './views/CommandCenter';
import ResultManagement from './views/ResultManagement';

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.SYS_ADMIN);
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard role={currentRole} />;
      case 'questions': return <QuestionBank />;
      case 'exams': return <ExamManagement role={currentRole} />;
      case 'scoring': return <LiveScoring role={currentRole} />;
      case 'monitor': return <CommandCenter />;
      case 'results': return <ResultManagement />;
      default: return <Dashboard role={currentRole} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        role={currentRole} 
      />
      
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header 
          currentRole={currentRole} 
          setCurrentRole={setCurrentRole} 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
