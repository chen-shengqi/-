
import React from 'react';
import { UserRole } from '../types';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  FileCheck, 
  ExternalLink,
  ClipboardList
} from 'lucide-react';

const ExamManagement: React.FC<{ role: UserRole }> = ({ role }) => {
  const isSiteAdmin = role === UserRole.SITE_ADMIN;
  const isExamAdmin = role === UserRole.EXAM_ADMIN || role === UserRole.SYS_ADMIN;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">考务安排与审批</h2>
          <p className="text-sm text-slate-500">管理评价批次、考评资源分配及流程审批</p>
        </div>
        {isSiteAdmin && (
          <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all">
            <ClipboardList size={18} /> 发起考务申报
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {[
          { id: 'B20241021-001', name: '电工(三级) - 厦门软件园分站', type: '技能实操', date: '2024-11-20', site: '厦门软件园一期考点', candidates: 45, status: '待审核' },
          { id: 'B20241021-002', name: '车工(二级) - 集美工业学院', type: '技能实操', date: '2024-11-22', site: '集美工业学院考点', candidates: 28, status: '已通过' },
          { id: 'B20241021-003', name: '焊工(一级) - 海沧技服中心', type: '技能实操', date: '2024-11-25', site: '海沧技考中心', candidates: 12, status: '运行中' },
        ].map(batch => (
          <div key={batch.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-blue-600">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">{batch.name}</h3>
                    <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                      批次号: <span className="font-mono text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">{batch.id}</span>
                      <span className="mx-1">•</span>
                      {batch.type}
                    </p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                  batch.status === '已通过' ? 'bg-green-100 text-green-700' :
                  batch.status === '待审核' ? 'bg-amber-100 text-amber-700' :
                  'bg-blue-100 text-blue-700 ring-2 ring-blue-500 ring-offset-2'
                }`}>
                  {batch.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin size={16} className="text-slate-400" />
                  <span className="text-sm">{batch.site}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Users size={16} className="text-slate-400" />
                  <span className="text-sm">考生: {batch.candidates} 人</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock size={16} className="text-slate-400" />
                  <span className="text-sm">{batch.date}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <FileCheck size={16} className="text-slate-400" />
                  <span className="text-sm">试卷: 已绑定(1份)</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
              <div className="flex gap-4">
                <button className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center gap-1.5">
                  <ClipboardList size={16} /> 查看申报表
                </button>
                <button className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center gap-1.5">
                  <Users size={16} /> 考评员分配
                </button>
              </div>
              <div className="flex gap-2">
                {isExamAdmin && batch.status === '待审核' && (
                  <>
                    <button className="px-4 py-1.5 bg-red-50 text-red-600 rounded-lg text-sm font-bold hover:bg-red-100 transition-colors">退回修改</button>
                    <button className="px-4 py-1.5 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 transition-colors">同意开考</button>
                  </>
                )}
                <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-white transition-colors flex items-center gap-1">
                  详情 <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExamManagement;
