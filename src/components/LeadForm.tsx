/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Send, CheckCircle, ShieldCheck, Mail, Phone, ExternalLink, HelpCircle } from 'lucide-react';
import { LeadFormData } from '../types';

interface LeadFormProps {
  selectedPackage: string;
  onClearSelectedPackage: () => void;
}

export default function LeadForm({ selectedPackage, onClearSelectedPackage }: LeadFormProps) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    industry: '',
    snsLink: '',
    agreed: true,
  });

  const [selectPkg, setSelectPkg] = useState<string>('all');
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync selected package from parent click event state
  useEffect(() => {
    if (selectedPackage) {
      setSelectPkg(selectedPackage);
      // Automatically scroll to the form with nice alignment
      const obj = document.getElementById('lead-form');
      if (obj) {
        obj.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [selectedPackage]);

  const validate = () => {
    const newErrors: Partial<Record<keyof LeadFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = '귀하 또는 사장님 성함을 작성해 주세요.';
    }

    const koreanPhoneRegex = /^(01[016789]{1})-?[0-9]{3,4}-?[0-9]{4}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = '진단 및 유선 상담 연락처(휴대폰 번호)를 입력해 주세요.';
    } else if (!koreanPhoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = '올바른 휴대폰 번호 형식을 입력해 주세요 (예: 010-1234-5678).';
    }

    if (!formData.industry) {
      newErrors.industry = '운영 중이신 비즈니스 업종 또는 전문 영역을 선택해 주세요.';
    }

    if (!formData.snsLink.trim()) {
      newErrors.snsLink = '현재 운영 중이거나 진단받을 지도 플레이스 혹은 인스타 주소를 남겨주세요.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof LeadFormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, agreed: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.agreed) {
      alert('무료 SNS 진단 신청을 완료하려면 개인정보 수집 및 활용 방침에 동의하셔야 합니다.');
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);

    // Mock Notion / CRM API integration logging representation
    setTimeout(() => {
      console.log('============= PREMIUM lead FORM SUBMITTED =============');
      console.log('TIMESTAMP:', new Date().toISOString());
      console.log('NAME:', formData.name);
      console.log('CONTACT PHONE:', formData.phone);
      console.log('BUSINESS INDUSTRY:', formData.industry);
      console.log('TARGET SNS URL:', formData.snsLink);
      console.log('CHOSEN PLAN INQUIRY:', selectPkg !== 'all' ? selectPkg : '일반 무료 마케팅 진단 상담');
      console.log('CRM DISPATCH STATUS: SUCCESS / OUTBOX ENQUEUED');
      console.log('========================================================');

      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Keep state clean and allow close action or self-expiration
      setFormData({
        name: '',
        phone: '',
        industry: '',
        snsLink: '',
        agreed: true,
      });
      onClearSelectedPackage();
    }, 1500);
  };

  return (
    <section id="lead-form" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Form Explainer (LG 5 Columns) */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <span className="text-xs font-extrabold tracking-widest text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full font-mono">
              Request Free Diagnostics Report
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-snug tracking-tight">
              2분 투자로 <br className="hidden lg:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
                수백만 원 가치의
              </span>{' '}
              <br className="sm:hidden" />
              진단 가이드를 가져가세요
            </h2>
            
            <p className="text-sm text-slate-500 font-semibold leading-relaxed">
              작성해주신 지도 플레이스 및 SNS 현황 데이터를 분석하여, 상권 내 경쟁사 대비 누락된 치명적 단점 3가지와 해결 전략 요약서를 24시간 내에 발송해 드립니다.
            </p>

            {/* Micro value list cards */}
            <div className="space-y-4 pt-4 text-left">
              <div className="flex items-start gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 font-bold font-mono text-sm">
                  1
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase">맞춤형 채널 포지셔닝 타진</h4>
                  <p className="text-xs text-slate-500 font-medium">단순 뜬구름 잡는 조언이 아닌, 경쟁 피드 가독성과 노출 강약을 비교합니다.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 font-bold font-mono text-sm">
                  2
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase">전하 수수료 감소 피드백 제안</h4>
                  <p className="text-xs text-slate-500 font-medium">유입에서 이탈하는 주 무대를 진단하고 가독성을 높일 수 있는 카피 제안.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 justify-center lg:justify-start text-xs text-slate-400 font-bold pt-2">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              <span>보안 가이드에 의해 개인정보는 암호화되어 소멸됩니다.</span>
            </div>
          </div>

          {/* Form Body Box Container (LG 7 Columns) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl shadow-slate-100 relative">
            
            {/* Success Micro-Modal Overlaid Inside Card */}
            {isSuccess && (
              <div className="absolute inset-0 bg-white/95 rounded-3xl z-20 flex flex-col items-center justify-center text-center p-6 sm:p-10 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 mb-6 animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2 tracking-tight">
                  무료 진단 요청 접수 완료!
                </h3>
                <p className="text-sm text-slate-600 font-bold max-w-sm mb-6 leading-relaxed">
                  진단 요청이 안전하게 완료되었습니다. 에이전시 크루가 면밀히 분석한 후 24시간 이내에 남겨주신 연락처로 개별 연락 및 기획안을 발송해 드리겠습니다.
                </p>
                
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-150 w-full max-w-sm text-left mb-6">
                  <span className="text-[10px] font-bold text-slate-400 font-mono tracking-widest block mb-2 uppercase">접수 확인 실시간 타임</span>
                  <div className="flex justify-between text-xs text-slate-600 font-bold">
                    <span>심사 대기 번호</span>
                    <span className="text-indigo-600">A-2042번</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  새로 신청 문의하기
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Form Upper Details */}
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-black text-indigo-600 uppercase">Input Requirements</span>
                <span className="block text-slate-500 text-xs mt-1 font-semibold">모두 정확히 기재해 주셔야 전문적인 상권 진단 보고서가 작성됩니다.</span>
              </div>

              {/* Name Input */}
              <div className="space-y-1.5Column">
                <label htmlFor="name-input" className="block text-xs font-extrabold text-slate-700">
                  성함 / 업체 대표명 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name-input"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="예: 홍길동 사장님"
                  className={`w-full px-4 py-3.5 rounded-xl border bg-slate-50/60 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all ${
                    errors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-indigo-600'
                  }`}
                />
                {errors.name && <p className="text-xs text-red-500 font-bold">{errors.name}</p>}
              </div>

              {/* Contact Phone */}
              <div className="space-y-1.5Column">
                <label htmlFor="phone-input" className="block text-xs font-extrabold text-slate-700">
                  상담 연락처 (휴대폰 번호) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="phone-input"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="예: 010-1234-5678"
                  className={`w-full px-4 py-3.5 rounded-xl border bg-slate-50/60 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all ${
                    errors.phone ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-indigo-600'
                  }`}
                />
                {errors.phone && <p className="text-xs text-red-500 font-bold">{errors.phone}</p>}
              </div>

              {/* Business Industry Dropdown */}
              <div className="space-y-1.5Column">
                <label htmlFor="industry-input" className="block text-xs font-extrabold text-slate-700">
                  비즈니스 업종 분과 <span className="text-red-500">*</span>
                </label>
                <select
                  id="industry-input"
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3.5 rounded-xl border bg-slate-50/60 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all ${
                    errors.industry ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-indigo-600'
                  }`}
                >
                  <option value="">-- 선택해 주세요 --</option>
                  <option value="F&B">F&B 식음료 / 카페 / 요식업</option>
                  <option value="beauty">에스테틱 / 여드름 피부과 / 네일숍</option>
                  <option value="edu">보습학원 / 예체능 / 전문직 상담 교육</option>
                  <option value="interior">쇼룸 인테리어 / 가구 매장 / 공방</option>
                  <option value="commerce">온라인 쇼핑몰 / 스마트스토어 / 지식창업</option>
                  <option value="etc">기타 기타 오프라인 업소</option>
                </select>
                {errors.industry && <p className="text-xs text-red-500 font-bold">{errors.industry}</p>}
              </div>

              {/* Target SNS Link or Map Place URL */}
              <div className="space-y-1.5Column">
                <label htmlFor="snsLink-input" className="block text-xs font-extrabold text-slate-700">
                  현재 운영 중인 SNS 링크 또는 지도 플레이스명 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="snsLink-input"
                  name="snsLink"
                  value={formData.snsLink}
                  onChange={handleInputChange}
                  placeholder="예: instagram.com/mymall 또는 '송도 라망베이커리'"
                  className={`w-full px-4 py-3.5 rounded-xl border bg-slate-50/60 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all ${
                    errors.snsLink ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-indigo-600'
                  }`}
                />
                {errors.snsLink && <p className="text-xs text-red-500 font-bold">{errors.snsLink}</p>}
              </div>

              {/* Service Package Preference Sync (CRO integration link) */}
              <div className="space-y-1.5Column">
                <label htmlFor="pkg-select" className="block text-xs font-extrabold text-slate-700">
                  선호 마케팅 상담 모델 종류
                </label>
                <select
                  id="pkg-select"
                  value={selectPkg}
                  onChange={(e) => setSelectPkg(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 focus:outline-none"
                >
                  <option value="all">특별히 없음 - 기초 브랜드 무료 SNS 진단 추천</option>
                  <option value="월 50만 원 고효율 AI 관리형 패키지">월 50만 원 고효율 AI 관리형 패키지 선택</option>
                  <option value="성과 보수형 매출 견인 파트너십">성과 보수형 매출 견인 파트너십 선택</option>
                  <option value="AI 마케팅 무기 가방 (전자책 & 템플릿)">AI 마케팅 무기 가방 (전자책 & 템플릿) 연계</option>
                </select>
              </div>

              {/* Terms of Collection Box */}
              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreed}
                    onChange={handleCheckboxChange}
                    className="w-4.5 h-4.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 accent-indigo-600 mt-0.5"
                  />
                  <span className="text-xs text-slate-500 font-semibold leading-relaxed">
                    개인정보 수집 및 마케팅 활용(24h 가이드 전송용 연락처 축적 및 플레이스 분석용) 방침에 전적으로 동의합니다. (작성 즉시 철회 상담 및 파기 가능)
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-extrabold text-base hover:bg-indigo-700 shadow-xl shadow-indigo-150 transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>진단 데이터를 AI 빌드 전송 중...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 fill-white" />
                    <span>무료 SNS 정밀 분석 리포트 받아보기</span>
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
