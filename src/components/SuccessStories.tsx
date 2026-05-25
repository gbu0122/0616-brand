/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Quote, Sparkles, TrendingUp, CheckCircle, ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import { successStories } from '../data';
import { SuccessStory } from '../types';

export default function SuccessStories() {
  const [activeStoryIndex, setActiveStoryIndex] = useState<number>(0);
  const story: SuccessStory = successStories[activeStoryIndex];

  // Map each story to visual numeric data for the mini custom premium chart
  const getChartData = (id: string) => {
    switch (id) {
      case 'st1': // Bakery Cafe
        return {
          beforeLabel: '월 매출 820만',
          afterLabel: '월 매출 3,450만 (4.2배 Growth)',
          beforePercent: 24,
          afterPercent: 100,
          growthRate: '+320% 매출 증가',
          color: 'from-amber-500 to-orange-600',
        };
      case 'st2': // Pilates
        return {
          beforeLabel: '월 상담 문의 4건',
          afterLabel: '월 상담 문의 64건 (16배 Growth)',
          beforePercent: 6,
          afterPercent: 96,
          growthRate: '+1,500% 문의 폭주',
          color: 'from-emerald-400 to-teal-600',
        };
      case 'st3': // English Academy
        default:
        return {
          beforeLabel: '신규 등록 50% 미달',
          afterLabel: '선착순 마감 + 대기 40팀',
          beforePercent: 30,
          afterPercent: 100,
          growthRate: '조기 마감 성공',
          color: 'from-indigo-500 to-violet-600',
        };
    }
  };

  const chartInfo = getChartData(story.id);

  const handleNext = () => {
    setActiveStoryIndex((prev) => (prev + 1) % successStories.length);
  };

  const handlePrev = () => {
    setActiveStoryIndex((prev) => (prev - 1 + successStories.length) % successStories.length);
  };

  return (
    <section id="success-stories" className="py-20 md:py-28 bg-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3.5 py-1.5 rounded-full font-mono">
            Empirical Growth Proof Records
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
            상상이 아닙니다. <br className="sm:hidden" />
            실제 사장님들의 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">통장 잔고 상승</span> 기록
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-medium">
            AI 마케팅 도입 전과 도입 후의 확실한 온도 차이, 실 매출 수치로 증명해 드립니다.
          </p>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* TESTIMONIAL VIEW (LG 7 Columns - Left) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-md flex flex-col justify-between relative overflow-hidden">
            {/* Background Quotes Watermark */}
            <Quote className="absolute -top-6 -right-6 w-36 h-36 text-slate-50/70 -z-5 pointer-events-none" />

            {/* Stories Tab Toggle Menu */}
            <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none border-b border-slate-100">
              {successStories.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setActiveStoryIndex(idx)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    activeStoryIndex === idx
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/50 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {s.companyName.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Testimonial Core Body */}
            <div className="space-y-6 relative z-10 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black px-2.5 py-1 bg-gradient-to-r from-indigo-500 to-violet-500 text-white rounded-md uppercase font-sans">
                  {story.tag}
                </span>
                <span className="text-xs font-bold text-slate-400 font-mono">
                  {story.industry}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug tracking-tight">
                "{story.title}"
              </h3>

              <p className="text-sm text-slate-600 font-semibold leading-relaxed">
                {story.quote}
              </p>
            </div>

            {/* Client Card Footer with Stepper Controls */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="block font-black text-slate-900 text-sm">
                  {story.author} {story.position}
                </span>
                <span className="text-xs text-slate-400 font-semibold">
                  {story.companyName} 대표 파트너
                </span>
              </div>

              {/* Slider Controller buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 transition-all border border-slate-200/60 cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-slate-400">
                  {activeStoryIndex + 1} / {successStories.length}
                </span>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 transition-all border border-slate-200/60 cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* GROWTH CHART VISUALIZER (LG 5 Columns - Right) */}
          <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-8 border border-slate-800 text-white flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              
              {/* Header Box */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-violet-400" />
                  <span className="text-xs font-black text-slate-400 font-mono tracking-wider uppercase">
                    Core Metrics Comparison
                  </span>
                </div>
                
                {/* Visual Real-time badge */}
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                  ACCURATE
                </span>
              </div>

              {/* Large Growth Stat Badge */}
              <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 flex items-center justify-between animate-pulse">
                <div>
                  <span className="text-xs font-bold text-slate-500 block leading-none mb-1">
                    {story.metricName}
                  </span>
                  <span className="text-xl font-bold font-mono text-emerald-400">
                    {chartInfo.growthRate}
                  </span>
                </div>
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>

              {/* Interactive Custom Bar Chart */}
              <div className="space-y-6 py-4">
                
                {/* Before Bar Container */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-400 font-bold">
                    <span>0616 AI 도입 전 일반 지출</span>
                    <span>{story.beforeValue}</span>
                  </div>
                  
                  <div className="relative h-12 bg-slate-950/40 rounded-xl border border-slate-800 overflow-hidden flex items-center px-4">
                    {/* Background Solid Progress Bar */}
                    <div
                      className="absolute left-0 top-0 bottom-0 bg-slate-800 transition-all duration-700"
                      style={{ width: `${chartInfo.beforePercent}%` }}
                    />
                    
                    {/* Foreground label */}
                    <span className="relative z-10 text-xs text-slate-400 font-bold font-mono">
                      {chartInfo.beforeLabel}
                    </span>
                  </div>
                </div>

                {/* Arrow indicator representing growth */}
                <div className="flex justify-center">
                  <div className="px-3.5 py-1.5 bg-indigo-500/10 border border-indigo-400/20 rounded-full text-[10px] font-black text-indigo-300 font-mono tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> AI HIGHER SCALE PROCESS APPLIED
                  </div>
                </div>

                {/* After Bar Container */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-extrabold text-indigo-400">
                    <span>0616 AI 타겟 최적화 스펙업</span>
                    <span className="font-mono text-emerald-400">{story.afterValue}</span>
                  </div>
                  
                  <div className="relative h-12 bg-slate-950/40 rounded-xl border border-indigo-900/40 overflow-hidden flex items-center px-4">
                    {/* Background Glowing Premium Gradient Bar */}
                    <div
                      className={`absolute left-0 top-0 bottom-0 bg-gradient-to-r ${chartInfo.color} transition-all duration-1000`}
                      style={{ width: `${chartInfo.afterPercent}%` }}
                    />
                    
                    {/* Foreground label */}
                    <span className="relative z-10 text-xs text-white font-extrabold font-mono flex items-center gap-1.5">
                      {chartInfo.afterLabel}
                    </span>
                  </div>
                </div>

              </div>

            </div>

            <div className="pt-4 border-t border-slate-800 text-center">
              <span className="text-[10px] font-semibold text-slate-500 block">
                * 위 성장 지표는 실제 파트너 정산 세금계산서 및 매출 장부 기준 실화입니다.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
