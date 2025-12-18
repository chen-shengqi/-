
import React from 'react';
import { UserRole } from '../types';
import { Bell, UserCircle2, ChevronDown } from 'lucide-react';

interface HeaderProps {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ currentRole, setCurrentRole }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-sm z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-slate-800">厦门市技能人才评价管理平台</h1>
        <div className="h-4 w-px bg-slate-200 mx-2"></div>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <span>福建省</span>
          <span>/</span>
          <span>厦门市</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 hover:border-blue-400 transition-colors text-sm font-medium text-slate-700 bg-slate-50">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            模拟角色: {currentRole}
            <ChevronDown size={14} className="text-slate-400" />
          </button>
          
          <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-xl py-1 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all">
            {Object.values(UserRole).map(role => (
              <button
                key={role}
                onClick={() => setCurrentRole(role)}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${currentRole === role ? 'text-blue-600 font-semibold' : 'text-slate-600'}`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <button className="relative text-slate-500 hover:text-slate-800 transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white font-bold">3</span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-800">张考官</p>
            <p className="text-xs text-slate-500">厦门软件园考点</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <UserCircle2 size={32} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
