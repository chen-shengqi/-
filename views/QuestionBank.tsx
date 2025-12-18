
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  ChevronRight, 
  ChevronDown, 
  FileText, 
  Settings2,
  MoreVertical,
  TreePine,
  Download,
  Upload
} from 'lucide-react';

const mockTree = [
  { id: '1', name: '01 电工 (2210)', type: 'occupation', open: true, children: [
    { id: '1-1', name: '基本操作技能', type: 'module', open: true, children: [
      { id: '1-1-1', name: '三相电机接线', type: 'project', children: [] },
      { id: '1-1-2', name: 'PLC控制程序编写', type: 'project', children: [] },
    ]},
    { id: '1-2', name: '故障分析与排除', type: 'module', children: [] },
  ]},
  { id: '2', name: '02 车工 (3102)', type: 'occupation', children: [] },
  { id: '3', name: '03 焊工 (1105)', type: 'occupation', children: [] },
];

const QuestionBank: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">技能知识树与题库</h2>
          <p className="text-sm text-slate-500">统一全市技能评价标准，结构化维护评分细则</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            <Upload size={16} /> 批量导入
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-shadow shadow-lg shadow-blue-500/20">
            <Plus size={16} /> 新增试题
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Knowledge Tree */}
        <div className="w-80 bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <span className="font-bold text-slate-700 flex items-center gap-2">
              <TreePine size={18} className="text-green-600" />
              职业工种树
            </span>
            <button className="text-slate-400 hover:text-blue-500"><Settings2 size={16} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {mockTree.map(node => (
              <div key={node.id}>
                <div 
                  className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer ${selectedNode === node.id ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-50 text-slate-600'}`}
                  onClick={() => setSelectedNode(node.id)}
                >
                  {node.open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  <span className="text-sm font-medium">{node.name}</span>
                </div>
                {node.open && node.children && (
                  <div className="ml-4 space-y-1 mt-1">
                    {node.children.map(child => (
                      <div key={child.id} className="text-sm text-slate-500 pl-4 py-1.5 border-l border-slate-100 hover:text-blue-600 cursor-pointer">
                        {child.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="搜索试题名称、工种编号..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm transition-colors">
              <Filter size={18} /> 筛选
            </button>
          </div>

          <div className="flex-1 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">试题编号</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">题目名称</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">考核等级</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">类型</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">状态</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { id: 'T001', name: '三相异步电动机定子绕组的首尾端判别', level: '初级', type: '实操题', status: '已发布' },
                  { id: 'T002', name: '万用表测量直流电压及电阻', level: '初级', type: '实操题', status: '已发布' },
                  { id: 'T003', name: '可编程控制器(PLC)程序设计', level: '中级', type: '信息专项', status: '草稿' },
                  { id: 'T004', name: '单项供电系统故障检修', level: '高级', type: '实操题', status: '已发布' },
                  { id: 'T005', name: '安全规程与防护措施', level: '通用', type: '理论题', status: '已发布' },
                ].map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{item.id}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-800">{item.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{item.level}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                        item.type === '信息专项' ? 'bg-purple-100 text-purple-700' : 
                        item.type === '实操题' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`flex items-center gap-1.5 text-sm ${item.status === '已发布' ? 'text-green-600 font-medium' : 'text-slate-400'}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${item.status === '已发布' ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><FileText size={16} /></button>
                        <button className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors"><MoreVertical size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionBank;
