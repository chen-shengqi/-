
import React, { useState } from 'react';
import { UserRole } from '../types';
import { 
  Play, 
  Pause, 
  Info, 
  AlertTriangle, 
  CheckCircle, 
  User, 
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  Save,
  ClipboardCheck
} from 'lucide-react';

const LiveScoring: React.FC<{ role: UserRole }> = ({ role }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [scores, setScores] = useState<Record<string, boolean>>({});

  const standards = [
    { id: 's1', point: '安全文明生产：穿戴劳保用品，操作前检查设备', score: 10, isMandatory: true },
    { id: 's2', point: 'PLC接线：输入输出点位与图纸一致', score: 25, isMandatory: false },
    { id: 's3', point: '通讯参数设置：波特率、地址配置正确', score: 15, isMandatory: false },
    { id: 's4', point: '程序运行：电机能按逻辑启动并调速', score: 30, isMandatory: true, minScore: 20 },
    { id: 'neg1', point: '带电接线（违反安全红线）', isNegation: true },
  ];

  const toggleScore = (id: string) => {
    setScores(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 p-2 rounded-lg">
            <User className="text-blue-600" size={24} />
          </div>
          <div>
            <h2 className="font-bold text-slate-800">当前考生：王小明 (35020319950101XXXX)</h2>
            <p className="text-xs text-slate-500">考核项目：三相异步电机PLC变频控制系统安装与调试</p>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <div className="text-right">
            <p className="text-xs text-slate-400">当前总分</p>
            <p className="text-2xl font-black text-blue-600">85<span className="text-sm font-normal text-slate-400"> / 100</span></p>
          </div>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 shadow-lg shadow-green-500/20">
            <Save size={18} /> 提交成绩
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Video / Material Feed */}
        <div className="flex-1 bg-slate-900 rounded-2xl relative overflow-hidden flex flex-col group">
          <img src="https://picsum.photos/800/600?grayscale" alt="Live Feed" className="flex-1 object-cover opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white">
              <Play size={48} fill="currentColor" />
            </button>
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-lg flex items-center justify-between text-white text-sm">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div> REC 01:24:05</span>
              <span>CAM 01 - 操作区域</span>
            </div>
            <div className="flex items-center gap-4">
              <Pause size={18} className="cursor-pointer" />
              <Info size={18} className="cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Scoring Panel */}
        <div className="w-96 bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
            <span className="font-bold text-slate-700 flex items-center gap-2">
              <ClipboardList size={18} className="text-blue-500" />
              实操评分表
            </span>
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <span className="w-2 h-2 rounded-full bg-slate-200"></span>
              <span className="w-2 h-2 rounded-full bg-slate-200"></span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="bg-amber-50 border border-amber-100 p-3 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle size={18} className="text-amber-500 mt-0.5" />
                <p className="text-xs text-amber-800 font-medium">注意：否定项一旦勾选，本场考试判定为0分，请务必谨慎确认。</p>
              </div>
            </div>

            {standards.map((item) => (
              <div 
                key={item.id} 
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  item.isNegation 
                    ? (scores[item.id] ? 'bg-red-50 border-red-200' : 'bg-white border-slate-100 hover:border-red-200')
                    : (scores[item.id] ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-100 hover:border-blue-200')
                }`}
                onClick={() => toggleScore(item.id)}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[10px] font-black uppercase px-1.5 py-0.5 rounded ${
                    item.isNegation ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {item.isNegation ? '否定项' : `分值: ${item.score}`}
                  </span>
                  {scores[item.id] && <CheckCircle size={18} className={item.isNegation ? "text-red-500" : "text-blue-500"} />}
                </div>
                <p className="text-sm font-semibold text-slate-800">{item.point}</p>
                {item.isMandatory && (
                  <div className="mt-2 flex items-center gap-1.5 text-[10px] text-blue-600 font-bold bg-blue-100/50 w-fit px-2 py-0.5 rounded">
                    <ShieldCheck size={12} /> 核心必达题 (需达{item.minScore}分)
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-500 mb-2">考评评语</label>
            <textarea 
              className="w-full h-24 p-3 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="请输入现场考评发现的问题与建议..."
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  );
};

// Added ClipboardCheck to imports and using it here
const ClipboardList = ({ size, className }: any) => <ClipboardCheck size={size} className={className} />;

export default LiveScoring;
