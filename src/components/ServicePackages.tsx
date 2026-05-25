/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, ArrowRight, Star, HelpCircle, Shield, ShoppingCart } from 'lucide-react';
import { servicePackages } from '../data';
import { ServicePackage } from '../types';

interface ServicePackagesProps {
  onSelectPackage: (pkgName: string) => void;
}

export default function ServicePackages({ onSelectPackage }: ServicePackagesProps) {
  
  const handleCtaClick = (pkg: ServicePackage) => {
    if (pkg.type === 'static') {
      // Simulate external premium Toss payment link
      window.open(pkg.link, '_blank', 'noopener,noreferrer');
    } else {
      onSelectPackage(pkg.name);
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3.5 py-1.5 rounded-full font-mono">
            Unbeatable Pricing & Value packages
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
            비싸고 효과 없는 마케팅은 종결합니다 <br className="hidden sm:inline" />
            <span className="text-indigo-600">사장님의 주머니 사정</span>에 맞춘 고효율 실용 구좌
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-medium">
            동네 알바생 시급도 안되는 실속 비용으로 비즈니스의 성장 부스터를 달아보세요.
          </p>
        </div>

        {/* Package Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {servicePackages.map((pkg) => {
            const isFeatured = pkg.type === 'growth';
            const isPartnership = pkg.type === 'partnership';

            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 transform hover:translate-y-[-4px] ${
                  isFeatured
                    ? 'bg-white border-2 border-indigo-600 shadow-xl shadow-indigo-100/60 ring-4 ring-indigo-50'
                    : 'bg-white border border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Visual badge for premium feature */}
                {pkg.badge && (
                  <span
                    className={`absolute -top-3.5 right-6 px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider shadow-sm animate-bounce ${
                      isFeatured
                        ? 'bg-indigo-600 text-white'
                        : 'bg-amber-500 text-white'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                )}

                <div>
                  {/* Category Stamp */}
                  <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-500 block uppercase mb-2">
                    {isFeatured ? 'Growth Partner' : isPartnership ? 'Strategic Alliance' : 'Fast Asset Store'}
                  </span>

                  {/* Name & Pricing */}
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 tracking-tight">
                    {pkg.name}
                  </h3>
                  
                  <div className="flex items-baseline gap-1 bg-slate-50 rounded-2xl p-4 mb-6 border border-slate-100">
                    <span className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight">
                      {pkg.price}
                    </span>
                    <span className="text-slate-500 font-semibold text-xs font-mono lowercase">
                      / {pkg.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 mb-6 font-medium leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="h-px bg-slate-100 w-full mb-6" />

                  {/* Core Features Checkmarks */}
                  <div className="space-y-3.5 mb-8">
                    <span className="text-xs font-bold text-slate-400 font-mono tracking-wider block uppercase mb-2">
                      포함된 주요 서비스 내역
                    </span>
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <span
                          className={`inline-flex p-0.5 rounded-full mt-0.5 shrink-0 ${
                            isFeatured ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                        <span className="text-sm text-slate-600 font-semibold leading-relaxed">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lead Action CTA Button */}
                <button
                  onClick={() => handleCtaClick(pkg)}
                  className={`w-full py-4 rounded-2xl font-black text-sm tracking-tight transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    isFeatured
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg shadow-indigo-100 hover:shadow-indigo-200'
                      : isPartnership
                      ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm hover:shadow-md'
                      : 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm hover:shadow-md flex items-center gap-1.5'
                  }`}
                >
                  {pkg.type === 'static' ? (
                    <>
                      <ShoppingCart className="w-4 h-4 fill-white" />
                      <span>{pkg.ctaText}</span>
                    </>
                  ) : (
                    <>
                      <span>{pkg.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Satisfaction Guarantee Notice Box */}
        <div className="mt-16 max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center gap-6 justify-between transform hover:scale-[1.01] transition-all">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-base text-slate-900 flex items-center gap-1.5">
                안심 환불제 탑재 
                <span className="text-xs font-bold text-indigo-600 px-2.5 py-0.5 bg-indigo-50 rounded-md font-sans">
                  Risk Free Guarantee
                </span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">
                0616 AI는 사장님의 파트너입니다. 1개월 차 광고 효과 미달 혹은 불만족 시, 복잡한 사유 없이 100% 전액 대행료 보장 환불을 약속합니다.
              </p>
            </div>
          </div>
          <button
            onClick={() => onSelectPackage('월 50만 원 고효율 AI 관리형 패키지')}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap"
          >
            안심 제도 자세히 묻기
          </button>
        </div>

      </div>
    </section>
  );
}
