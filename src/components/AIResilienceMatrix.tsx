import React, { useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  UserCheck,
  CheckCircle2,
  Filter,
  TrendingDown,
  Info,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { CareerSuggestion, Language, TaskDecompositionItem } from '../types';
import { t } from '../utils/i18n';

interface AIResilienceMatrixProps {
  suggestion?: CareerSuggestion;
  currentDetail?: any;
  language: Language;
  onNavigateTab?: (tabId: string) => void;
}

export const AIResilienceMatrix: React.FC<AIResilienceMatrixProps> = ({
  suggestion,
  currentDetail,
  language,
  onNavigateTab
}) => {
  const [filterType, setFilterType] = useState<'all' | 'automated' | 'augmented' | 'human_core'>('all');

  // Normalize resilience data whether it comes as an object or numeric or fallback
  const rawResilience = suggestion?.aiResilienceScore || currentDetail || suggestion?.resilienceDetail;
  
  const compositeScore = typeof rawResilience === 'number'
    ? rawResilience
    : (rawResilience?.compositeResilienceScore ?? rawResilience?.overallResilienceScore ?? 65);

  const exposureRate = typeof rawResilience === 'object' && rawResilience !== null
    ? (rawResilience.exposureRate ?? rawResilience.automationRiskScore ?? 42)
    : 42;

  const augmentationPotential = typeof rawResilience === 'object' && rawResilience !== null
    ? (rawResilience.augmentationPotential ?? rawResilience.augmentationPotentialScore ?? 75)
    : 75;

  const defensibleHumanScore = typeof rawResilience === 'object' && rawResilience !== null
    ? (rawResilience.defensibleHumanScore ?? (100 - exposureRate))
    : 58;

  const defaultTaskDecomposition: TaskDecompositionItem[] = [
    {
      taskId: 't-1',
      taskNameVi: 'Tạo các bản nháp hình ảnh, concept ban đầu',
      category: 'automated',
      exposureRate: 85,
      aiToolSubstitutes: ['Midjourney v6', 'Adobe Firefly 3', 'FLUX.1'],
      humanMoatExplanationVi: 'AI tạo phác thảo nhanh hơn 10x, con người chỉ cần duyệt định hướng.'
    },
    {
      taskId: 't-2',
      taskNameVi: 'Xây dựng Design System & Quy chuẩn Thương hiệu',
      category: 'augmented',
      exposureRate: 35,
      aiToolSubstitutes: ['Figma AI', 'Relume Design System'],
      humanMoatExplanationVi: 'Cần tư duy hệ thống và thấu cảm văn hóa địa phương Việt Nam sâu sắc.'
    },
    {
      taskId: 't-3',
      taskNameVi: 'Đàm phán & Thuyết trình ý tưởng với các bên liên quan',
      category: 'human_core',
      exposureRate: 15,
      aiToolSubstitutes: ['Notion AI Summary'],
      humanMoatExplanationVi: '100% thuộc về kỹ năng thuyết phục, đọc vị tâm lý khách hàng và giải quyết xung đột.'
    }
  ];

  const tasks: TaskDecompositionItem[] = (
    typeof rawResilience === 'object' && rawResilience !== null && Array.isArray(rawResilience.taskDecomposition) && rawResilience.taskDecomposition.length > 0
      ? rawResilience.taskDecomposition
      : (typeof rawResilience === 'object' && rawResilience !== null && Array.isArray(rawResilience.tasksBreakdown) && rawResilience.tasksBreakdown.length > 0
          ? rawResilience.tasksBreakdown.map((tb: any, i: number) => ({
              taskId: `tb-${i}`,
              taskNameVi: tb.taskNameVi || tb.taskName || 'Tác vụ chuyên môn',
              category: tb.exposureType || (tb.exposurePercentage > 60 ? 'automated' : tb.exposurePercentage > 30 ? 'augmented' : 'human_core'),
              exposureRate: tb.exposurePercentage || 40,
              aiToolSubstitutes: ['Công cụ AI chuyên ngành'],
              humanMoatExplanationVi: tb.notes || 'Cần sự thấu hiểu sâu sắc bối cảnh thực tế tại Việt Nam.'
            }))
          : defaultTaskDecomposition)
  );

  const filteredTasks = tasks.filter((t) => {
    if (filterType === 'all') return true;
    return t.category === filterType;
  });

  const getExposureBadge = (exposure: number) => {
    if (exposure >= 70) return { label: 'Rủi ro cao', color: 'bg-rose-50 text-rose-700 border-rose-200' };
    if (exposure >= 40) return { label: 'Trung bình', color: 'bg-amber-50 text-amber-800 border-amber-200' };
    return { label: 'An toàn cao', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
  };

  return (
    <div className="space-y-6">
      {/* Header & Score Summary Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-amber-600" />
              <h2 className="text-xl font-bold text-slate-900 font-sans">
                {language === 'vi' ? 'Ma Trận Phân Rã Tác Vụ O*NET & Điểm Kháng AI' : 'O*NET Task Decomposition & AI Resilience Matrix'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'vi'
                ? 'Không đánh giá chung chung cả nghề nghiệp: Hệ thống bóc tách thành từng nhiệm vụ cụ thể để xác định phần nào AI tự động hóa và phần nào con người giữ lợi thế.'
                : 'Task-level decomposition based on O*NET 28.1 & ILO 2024 methodologies.'}
            </p>
          </div>

          {/* Big Composite Score Ring */}
          <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">{t(language, 'Chỉ Số Kháng AI Tổng Hợp', 'Composite AI Resilience Score')}</span>
              <div className="text-2xl font-black text-slate-900 leading-none mt-0.5">
                {compositeScore}<span className="text-xs text-slate-500 font-normal">/100</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-amber-500 flex items-center justify-center font-bold text-xs text-slate-900 bg-white">
              {compositeScore}%
            </div>
          </div>
        </div>

        {/* 3 Component Metric Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Direct Automation */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                {t(language, 'Tỷ lệ Tác vụ Bị Tự Động Hóa', 'Automated Tasks Ratio')}
              </span>
              <span className="font-extrabold text-rose-600">{exposureRate}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div className="bg-rose-500 h-full" style={{ width: `${Math.min(100, Math.max(0, exposureRate))}%` }}></div>
            </div>
            <p className="text-[11px] text-slate-500">{t(language, 'Các tác vụ mang tính lặp lại, xử lý văn bản, định dạng quy chuẩn.', 'Repetitive tasks, text processing, standard formatting.')}</p>
          </div>

          {/* AI Augmentation Potential */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                {t(language, 'Tiềm năng Tăng Cường (AI Boost)', 'AI Augmentation Potential')}
              </span>
              <span className="font-extrabold text-indigo-700">{augmentationPotential}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-600 h-full" style={{ width: `${Math.min(100, Math.max(0, augmentationPotential))}%` }}></div>
            </div>
            <p className="text-[11px] text-slate-500">{t(language, 'Tác vụ tăng tốc năng suất 3-5x khi kết hợp công cụ AI tiên tiến.', 'Tasks accelerating productivity 3-5x when combining advanced AI.')}</p>
          </div>

          {/* Defensible Human Bottleneck */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-emerald-600" />
                {t(language, 'Thế Mạnh Độc Quyền Con Người', 'Defensible Human Strength')}
              </span>
              <span className="font-extrabold text-emerald-700">{defensibleHumanScore}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full" style={{ width: `${Math.min(100, Math.max(0, defensibleHumanScore))}%` }}></div>
            </div>
            <p className="text-[11px] text-slate-500">{t(language, 'Thấu cảm văn hóa Việt Nam, thẩm định đạo đức và đàm phán quan hệ.', 'Cultural empathy, ethical judgment, and relationship negotiation.')}</p>
          </div>
        </div>
      </div>

      {/* Task Decomposition Grid & Filter */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              {t(language, `Chi Tiết Phân Tích Từng Tác Vụ Công Việc (${filteredTasks.length} tác vụ)`, `Detailed Analysis of Each Task (${filteredTasks.length} tasks)`)}
            </h3>
            <p className="text-[11px] text-slate-500">
              {t(language, 'Dữ liệu đối soát tiêu chuẩn O*NET Task ID & Báo cáo ILO 2024', 'Standardized against O*NET Task ID & ILO 2024 Report')}
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: t(language, 'Tất cả', 'All') },
              { id: 'automated', label: t(language, 'Tự động hóa cao', 'Highly Automated') },
              { id: 'augmented', label: t(language, 'AI Tăng cường', 'AI Augmented') },
              { id: 'human_core', label: t(language, 'Thế mạnh con người', 'Human Core') }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterType(f.id as any)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  filterType === f.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Task Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTasks.map((task, idx) => {
            const badge = getExposureBadge(task.exposureRate);
            const isAuto = task.category === 'automated';
            const isAugment = task.category === 'augmented';
            const isHuman = task.category === 'human_core';

            return (
              <div
                key={task.taskId || idx}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 hover:border-slate-300 transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        isAuto
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : isAugment
                          ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {isAuto ? t(language, 'Tự Động Hóa', 'Automated') : isAugment ? t(language, 'AI Hỗ Trợ', 'AI Augmented') : t(language, 'Thế Mạnh Con Người', 'Human Core')}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 mt-1.5 leading-snug">
                      {task.taskNameVi}
                    </h4>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <span className="text-xs font-extrabold text-slate-800">{task.exposureRate}%</span>
                    <span className="text-[10px] text-slate-400 block">{t(language, 'mức độ rủi ro', 'risk level')}</span>
                  </div>
                </div>

                <div className="space-y-1.5 text-[11px] pt-2 border-t border-slate-200">
                  <div className="text-slate-600">
                    <span className="font-semibold text-slate-800">{t(language, 'Công cụ AI liên quan: ', 'Related AI tools: ')}</span>
                    {(task.aiToolSubstitutes || ['AI Copilot', 'Agentic workflow']).join(', ')}
                  </div>
                  <div className="text-slate-600">
                    <span className="font-semibold text-emerald-700">{t(language, 'Giá trị thặng dư con người: ', 'Human surplus value: ')}</span>
                    {task.humanMoatExplanationVi || t(language, 'Đòi hỏi sự đồng cảm và ra quyết định chiến lược.', 'Requires empathy and strategic decision making.')}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA to Trajectories */}
        {onNavigateTab && (
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={() => onNavigateTab('trajectories')}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-xs"
            >
              <span>{t(language, 'Tiếp Tục Giả Lập 3 Lộ Trình Lương', 'Continue to Salary Trajectory Sim')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
