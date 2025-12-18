
import React from 'react';
import { 
  Award, 
  FileText, 
  CheckCircle2, 
  Download, 
  ExternalLink,
  Search,
  CheckSquare
} from 'lucide-react';

const ResultManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">成绩核查与发布</h2>
          <p className="text-sm text-slate-500">自动化判定结果，生成电子证书与公示信息</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
            <Download size={16} /> 导出报表
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-500/20">
            <CheckSquare size={16} /> 批量审核通过
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="按批次号、准考证号搜索..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
        <select className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none">
          <option>全部状态</option>
          <option>待公示</option>
          <option>已发布</option>
          <option>复核中</option>
        </select>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">考生信息</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">评价内容</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">综合成绩</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">必达题/否定项</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">结论</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { name: '王小明', id: '350203...', occupation: '电工', level: '三级', score: 85, mandatory: '已达标', negation: '未触发', result: '合格', status: '已发布' },
              { name: '李华', id: '350211...', occupation: '电工', level: '三级', score: 92, mandatory: '已达标', negation: '未触发', result: '优秀', status: '待公示' },
              { name: '赵铁柱', id: '350205...', occupation: '焊工', level: '二级', score: 58, mandatory: '未达标', negation: '未触发', result: '不合格', status: '待审核' },
              { name: '钱多多', id: '350202...', occupation: '电工', level: '三级', score: 0, mandatory: 'N/A', negation: '已触发', result: '不合格', status: '异常上报' },
            ].map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs">
                      {item.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{item.name}</p>
                      <p className="text-[10px] text-slate-500 font-mono">{item.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-slate-700">{item.occupation}</p>
                  <p className="text-[10px] text-slate-400">{item.level}</p>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`text-lg font-black ${item.score >= 60 ? 'text-blue-600' : 'text-red-500'}`}>
                    {item.score}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <p className={`text-[10px] font-bold ${item.mandatory === '已达标' ? 'text-green-600' : 'text-red-500'}`}>
                      必达题: {item.mandatory}
                    </p>
                    <p className={`text-[10px] font-bold ${item.negation === '未触发' ? 'text-slate-500' : 'text-red-600'}`}>
                      否定项: {item.negation}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${
                    item.result === '不合格' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {item.result}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button title="查看详情" className="p-1.5 text-slate-400 hover:text-blue-600"><ExternalLink size={16} /></button>
                    {item.result !== '不合格' && (
                      <button title="生成证书" className="p-1.5 text-slate-400 hover:text-amber-600"><Award size={16} /></button>
                    )}
                    <button title="成绩单" className="p-1.5 text-slate-400 hover:text-slate-800"><FileText size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultManagement;
