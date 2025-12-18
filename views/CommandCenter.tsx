
import React from 'react';
import { 
  Map as MapIcon, 
  Activity, 
  Video, 
  Zap, 
  AlertCircle,
  Eye,
  Maximize2
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';

const CommandCenter: React.FC = () => {
  const statusData = [
    { name: '正常进行', value: 12, color: '#10b981' },
    { name: '设备异常', value: 2, color: '#f59e0b' },
    { name: '未开始', value: 4, color: '#64748b' },
  ];

  return (
    <div className="h-full bg-slate-950 -m-6 p-6 flex flex-col gap-6 text-slate-300 overflow-hidden">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600/20 p-2 rounded border border-blue-500/30">
            <Zap className="text-blue-400" size={20} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tight">全市技能评价指挥监控中心</h2>
            <p className="text-xs text-slate-500 font-mono">LIVE MONITORING SYSTEM V2.5.0</p>
          </div>
        </div>
        <div className="flex gap-6">
          <div className="text-right">
            <p className="text-[10px] text-slate-500 uppercase font-bold">在线考点</p>
            <p className="text-xl font-black text-blue-400">24 / 28</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-500 uppercase font-bold">实时在考人数</p>
            <p className="text-xl font-black text-emerald-400">1,208</p>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Left Column: Stats */}
        <div className="col-span-3 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
          <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-xs font-bold text-slate-500 mb-4 flex items-center gap-2 uppercase tracking-widest">
              <Activity size={14} className="text-blue-500" />
              实时考场状态
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {statusData.map(item => (
                <div key={item.name} className="flex justify-between text-xs">
                  <span className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                    {item.name}
                  </span>
                  <span className="font-bold">{item.value} 考点</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-xs font-bold text-slate-500 mb-4 flex items-center gap-2 uppercase tracking-widest">
              <AlertCircle size={14} className="text-red-500" />
              异常预警
            </h3>
            <div className="space-y-3">
              {[
                { site: '海沧技考中心', error: '监控画面丢失', time: '14:20' },
                { site: '软件园分站', error: '考试包解密失败', time: '14:15' },
                { site: '集美工业站', error: '考评员张某离线', time: '14:02' },
              ].map((err, i) => (
                <div key={i} className="bg-red-950/20 border border-red-900/30 p-3 rounded-lg flex justify-between items-start">
                  <div>
                    <p className="text-xs font-bold text-red-400">{err.site}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{err.error}</p>
                  </div>
                  <span className="text-[10px] font-mono text-red-400/50">{err.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Map/Grid Monitoring */}
        <div className="col-span-6 flex flex-col gap-6">
          <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl relative overflow-hidden group">
            <img src="https://picsum.photos/1200/800?blur=10" alt="Map" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 p-8 flex flex-col justify-center items-center text-center">
              <div className="w-24 h-24 bg-blue-600/10 rounded-full flex items-center justify-center border border-blue-500/20 animate-pulse mb-4">
                <MapIcon size={40} className="text-blue-500" />
              </div>
              <h2 className="text-2xl font-black text-white mb-2 uppercase italic tracking-tighter">XIAMEN DIGITAL MAP</h2>
              <p className="text-slate-500 max-w-xs text-sm">点击切换至实景模式或接入考点实时监控画面进行远程巡查</p>
              <div className="flex gap-4 mt-8">
                <button className="px-6 py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition-colors">开启全局巡查</button>
                <button className="px-6 py-2 border border-slate-700 text-slate-400 font-bold rounded hover:bg-slate-800 transition-colors">图层切换</button>
              </div>
            </div>
          </div>
          
          <div className="h-48 grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl relative overflow-hidden group">
                <img src={`https://picsum.photos/300/200?random=${i}`} alt="Feed" className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
                <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-0.5 bg-black/60 rounded text-[9px] font-bold text-white">
                  <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse"></div> FEED 0{i}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-[10px] text-white font-bold truncate">考点 0{i} 实时操作间</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Site List */}
        <div className="col-span-3 bg-slate-900/50 border border-slate-800 rounded-xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Video size={14} className="text-indigo-400" />
              考点名录
            </h3>
            <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-400">共28个</span>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
            {[
              '思明软件园分站', '湖里创新园站', '海沧技教中心', '集美工信中心', '同安人力站', '翔安职校站'
            ].map((name, i) => (
              <div key={i} className="p-3 bg-slate-800/30 border border-slate-800 rounded-lg hover:border-blue-500/50 transition-colors group">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xs font-bold text-slate-300 group-hover:text-blue-400">{name}</h4>
                  <div className={`w-2 h-2 rounded-full ${i === 2 ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-green-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'}`}></div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[9px] text-slate-500">在考: 45人</p>
                    <p className="text-[9px] text-slate-500">考评: 4/5</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-1 text-slate-500 hover:text-white"><Eye size={12} /></button>
                    <button className="p-1 text-slate-500 hover:text-white"><Maximize2 size={12} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandCenter;
