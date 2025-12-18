
import React from 'react';
import { UserRole } from '../types';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  ArrowUpRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area 
} from 'recharts';

const data = [
  { name: '1月', exams: 45, pass: 38 },
  { name: '2月', exams: 52, pass: 42 },
  { name: '3月', exams: 61, pass: 48 },
  { name: '4月', exams: 48, pass: 35 },
  { name: '5月', exams: 72, pass: 60 },
  { name: '6月', exams: 85, pass: 72 },
];

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      {trend && (
        <span className="flex items-center text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded">
          <ArrowUpRight size={14} /> {trend}
        </span>
      )}
    </div>
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-bold text-slate-800 mt-1">{value}</h3>
  </div>
);

const Dashboard: React.FC<{ role: UserRole }> = ({ role }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="累计评价人数" value="12,845" icon={Users} color="bg-blue-600" trend="+12.5%" />
        <StatCard title="当前进行考试" value="18" icon={Calendar} color="bg-emerald-600" />
        <StatCard title="题库总数" value="3,402" icon={BookOpen} color="bg-amber-600" trend="+2.4%" />
        <StatCard title="考评员在线" value="156" icon={CheckCircle2} color="bg-indigo-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-500" />
              考核趋势分析 (近6个月)
            </h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorExams" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="exams" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorExams)" name="评价人数" />
                <Area type="monotone" dataKey="pass" stroke="#10b981" strokeWidth={3} fillOpacity={0} name="合格人数" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <AlertCircle size={18} className="text-amber-500" />
            待办事项
          </h3>
          <div className="space-y-4">
            {[
              { text: '三级电工考务申请待审批', time: '10分钟前', urgent: true },
              { text: '集美考点实操试卷包下载异常', time: '30分钟前', urgent: true },
              { text: '有3份督导报告需要查阅', time: '1小时前', urgent: false },
              { text: '系统例行维护提醒 (周五 22:00)', time: '3小时前', urgent: false },
              { text: '题库中有12道新试题待审核', time: '5小时前', urgent: false },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${item.urgent ? 'bg-red-500' : 'bg-slate-300'}`}></div>
                <div>
                  <p className="text-sm font-medium text-slate-800 leading-tight">{item.text}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-lg text-sm transition-colors">
            查看所有待办
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
