/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Eye, BarChart2, TrendingUp, Sparkles, MapPin, Instagram, Users } from 'lucide-react';
import { portfolioItems } from '../data';
import { PortfolioItem } from '../types';

export default function PortfolioGallery() {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: '전체 보기' },
    { id: 'F&B', name: '외식업/F&B' },
    { id: 'beauty', name: '에스테틱/커머스' },
    { id: 'edu', name: '학원/교육' },
    { id: 'interior', name: '리빙/인테리어' }
  ];

  // Map category tab string to items filter matcher
  const filteredItems = portfolioItems.filter((item) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'F&B') return item.category.includes('F&B');
    if (activeTab === 'beauty') return item.category.includes('크라우드펀딩') || item.category.includes('에스테틱');
    if (activeTab === 'edu') return item.category.includes('학원') || item.category.includes('교육');
    if (activeTab === 'interior') return item.category.includes('가구') || item.category.includes('인테리어');
    return true;
  });

  // Unique visually appealing content representations of Cardnews for backdrops
  const getCardOverlayDesign = (seed: string) => {
    switch (seed) {
      case 'bakery':
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-orange-50 to-amber-200/40 p-6 flex flex-col justify-between">
            <span className="text-[10px] font-black text-amber-700 bg-amber-100 border border-amber-300/40 px-2 py-1 rounded-md max-w-max uppercase font-sans">
              Bakery Cafe Trend
            </span>
            <div className="space-y-1.5">
              <span className="text-2xl font-black text-amber-900 tracking-tight block">LaMange</span>
              <p className="text-xs text-amber-800 font-bold leading-relaxed">
                "매일 구워내는 크로와상 한 입으로 <br />달콤한 하루를 시작해보세요."
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-amber-700 font-bold">
              <MapPin className="w-3.5 h-3.5" /> 송도 카페거리 대표 맛집
            </div>
          </div>
        );
      case 'cosmetics':
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-emerald-50 to-teal-100/50 p-6 flex flex-col justify-between">
            <span className="text-[10px] font-black text-teal-800 bg-teal-100 border border-teal-350/40 px-2 py-1 rounded-md max-w-max uppercase font-sans">
              Clean Vegan Edition
            </span>
            <div className="space-y-1.5">
              <span className="text-2xl font-black text-teal-900 tracking-tight block">SELENE Beauty</span>
              <p className="text-xs text-teal-800 font-bold leading-relaxed">
                "민감성 피부를 위해 자연에서 빌린 <br />단 방울의 속수분 진정 케어"
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-teal-700 font-bold">
              <Sparkles className="w-3.5 h-3.5" /> wadiz 크라우드펀딩 성공작
            </div>
          </div>
        );
      case 'academy':
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-blue-50/60 to-indigo-150/40 p-6 flex flex-col justify-between">
            <span className="text-[10px] font-black text-indigo-700 bg-indigo-100 border border-indigo-300/40 px-2 py-1 rounded-md max-w-max uppercase font-sans">
              Elite Prep Academy
            </span>
            <div className="space-y-1.5">
              <span className="text-2xl font-black text-indigo-900 tracking-tight block">Wisdom English</span>
              <p className="text-xs text-indigo-800 font-bold leading-relaxed">
                "대치동에서 증명된 입시 관리의 법칙 <br />방학 집중 마스터 특강 선착순 모집"
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-indigo-700 font-bold">
              <Users className="w-3.5 h-3.5" /> 주간 교육 입시 매니저 가이드
            </div>
          </div>
        );
      case 'interior':
        default:
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-zinc-50 to-slate-250/40 p-6 flex flex-col justify-between">
            <span className="text-[10px] font-black text-slate-700 bg-slate-200 border border-slate-300/40 px-2 py-1 rounded-md max-w-max uppercase font-sans">
              Premium Interior Design
            </span>
            <div className="space-y-1.5">
              <span className="text-2xl font-black text-slate-900 tracking-tight block">Urban Showroom</span>
              <p className="text-xs text-slate-800 font-bold leading-relaxed">
                "거실의 가치를 바꾸는 스칸디나비아 <br />가죽 소파 모바일 룸 프리뷰"
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-700 font-bold">
              <Instagram className="w-3.5 h-3.5" /> 릴스 바이럴 모바일 쇼룸
            </div>
          </div>
        );
    }
  };

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3.5 py-1.5 rounded-full font-mono">
              Creative Portfolio Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
              AI로 기획하고 <br className="sm:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">숫자</span>로 입증합니다
            </h2>
            <p className="text-sm sm:text-base text-slate-500 font-semibold">
              소상공인 파트너사들과 함께 달성해 온 생생한 실제 카드뉴스 샘플 및 매출 성장 데이터입니다.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => {
            const isHovered = hoveredId === item.id;

            return (
              <div
                key={item.id}
                className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row items-stretch cursor-pointer group"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                
                {/* Simulated Social Media Feed Thumbnail (Left/Top) */}
                <div className="sm:w-1/2 min-h-[220px] sm:min-h-auto relative overflow-hidden shrink-0">
                  {getCardOverlayDesign(item.imageSeed)}
                  
                  {/* Subtle Instagram Icon Overlay to suggest Social Content */}
                  <div className="absolute top-4 left-4 p-2 bg-slate-900/60 backdrop-blur-sm rounded-xl text-white">
                    <Instagram className="w-4 h-4" />
                  </div>
                </div>

                {/* Info and Real-time Metric Outcomes (Right/Bottom) */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 bg-white">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black px-2 py-0.5 bg-indigo-50 border border-indigo-150 text-indigo-600 rounded-md uppercase font-sans">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-400 font-mono">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-slate-950 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* High-Converting Success Metrics Block */}
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 font-mono tracking-widest block uppercase mb-3.5">
                      핵심 도달 성과 데이터
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {item.metrics.map((metric, index) => (
                        <div
                          key={index}
                          className="bg-indigo-55 rounded-xl p-2.5 text-center bg-indigo-50/40 border border-indigo-50"
                        >
                          <span className="text-[10px] text-slate-400 block font-bold truncate leading-none mb-1">
                            {metric.label}
                          </span>
                          <span className="text-sm font-black text-indigo-600 font-mono">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* Dynamic No-Items Fallback */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <span className="text-sm font-semibold text-slate-400">해당 분류의 포트폴리오는 준비 중입니다.</span>
          </div>
        )}

      </div>
    </section>
  );
}
