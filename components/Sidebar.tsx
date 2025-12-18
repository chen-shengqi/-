
import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  CalendarCheck, 
  ClipboardCheck, 
  MonitorPlay, 
  BarChart3, 
  ShieldAlert,
  Settings 
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role }) => {
  const menuItems = [
    { id: 'dashboard', label: '工作概览', icon: LayoutDashboard, roles: Object.values(UserRole) },
    { id: 'questions', label: '题库管理', icon: BookOpen, roles: [UserRole.SYS_ADMIN, UserRole.QUESTION_ADMIN] },
    { id: 'exams', label: '考务管理', icon: CalendarCheck, roles: [UserRole.SYS_ADMIN, UserRole.EXAM_ADMIN, UserRole.SITE_ADMIN] },
    { id: 'scoring', label: '实操评分', icon: ClipboardCheck, roles: [UserRole.ASSESSOR, UserRole.LEAD_ASSESSOR, UserRole.SYS_ADMIN] },
    { id: 'monitor', label: '监控巡考', icon: MonitorPlay, roles: [UserRole.SYS_ADMIN, UserRole.EXAM_ADMIN, UserRole.SUPERVISOR] },
    { id: 'results', label: '成绩发布', icon: BarChart3, roles: [UserRole.SYS_ADMIN, UserRole.EXAM_ADMIN] },
    { id: 'emergency', label: '应急处理', icon: ShieldAlert, roles: [UserRole.SYS_ADMIN, UserRole.SITE_ADMIN] },
    { id: 'settings', label: '系统设置', icon: Settings, roles: [UserRole.SYS_ADMIN] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">X</div>
        <div className="font-bold text-lg text-white leading-tight">厦门技能评价</div>
      </div>

      <nav className="flex-1 px-4 py-2">
        {filteredItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors mb-1 ${
              activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-3">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">当前角色</p>
          <p className="text-sm font-medium text-blue-400">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
