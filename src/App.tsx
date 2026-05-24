import { useState, useMemo } from "react";
import {
  Calculator,
  Percent,
  Copy,
  Check,
  TrendingUp,
  Coins,
  Scale,
  Receipt,
  Info,
  Briefcase
} from "lucide-react";
import { calculateTax, formatCurrency, formatPercentage, generateArabicReportText, EGYPT_TAX_BRACKETS_2025 } from "./taxUtils";

export default function App() {
  const [profitInput, setProfitInput] = useState<string>("500000"); // 500,000 EGP as default as in theme
  const [copied, setCopied] = useState<boolean>(false);

  // Parse the input securely
  const netProfitNumeric = useMemo(() => {
    const parsed = parseFloat(profitInput.replace(/,/g, ""));
    return isNaN(parsed) || parsed < 0 ? 0 : parsed;
  }, [profitInput]);

  // Compute the tax details
  const taxResult = useMemo(() => {
    return calculateTax(netProfitNumeric);
  }, [netProfitNumeric]);

  // Handle preset clicks
  const applyPreset = (value: number) => {
    setProfitInput(value.toString());
  };

  // Copy Arabic report to clipboard
  const handleCopyReport = async () => {
    try {
      const textReport = generateArabicReportText(taxResult);
      await navigator.clipboard.writeText(textReport);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  // Format the current date formatted nicely
  const formattedDate = useMemo(() => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F1F5F9] text-slate-900 font-sans p-4 sm:p-6 md:p-8 selection:bg-sky-100">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* GEOMETRIC THEMED HEADER SECTION */}
        <header className="bg-[#0F172A] text-white flex flex-col md:flex-row items-stretch md:items-center justify-between px-6 py-5 sm:px-10 sm:py-6 rounded-xl shadow-lg border border-slate-800 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#38BDF8] text-slate-950 rounded-lg flex items-center justify-center font-black text-2xl shadow-md cursor-default">
              %
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                حاسبة الضرائب المصرية 2025
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">
                بناءً على قانون الضرائب رقم 91 لسنة 2005 وتعديلاته حتى عام 2025/2026
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-medium self-start md:self-auto">
            <span className="opacity-75 text-xs sm:text-sm">السنة المالية لتكليف الدخل: 2025/2026</span>
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20 text-xs text-[#38BDF8] font-bold">
              محاسب مهني
            </span>
          </div>
        </header>

        {/* MAIN CONTAINER */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* RIGHT VIEW: INPUT & BRACKET GUIDE */}
          <section className="lg:col-span-5 space-y-6">
            
            {/* CALCULATOR INPUT CARD */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="border-b border-slate-150 pb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-slate-700" id="geometric_calc_icon" />
                  <h2 className="text-base font-bold text-slate-800">بيانات الوعاء الضريبي</h2>
                </div>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono font-bold">EGYPTIAN LAW</span>
              </div>

              {/* PROFIT INPUT */}
              <div className="space-y-2">
                <label htmlFor="net_profit_input" className="block text-sm font-bold text-slate-700">
                  صافي الربح السنوي (صافي الوعاء السنوي)
                </label>
                <div className="relative rounded-lg shadow-sm">
                  <input
                    id="net_profit_input"
                    type="text"
                    value={profitInput}
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^0-9.]/g, "");
                      setProfitInput(val);
                    }}
                    placeholder="أدخل صافي الأرباح السنوية..."
                    className="block w-full py-4 pr-4 pl-12 text-left font-mono text-2xl font-bold bg-slate-50 focus:bg-white text-slate-900 border-2 border-slate-200 focus:border-[#38BDF8] rounded-lg transition-all outline-none"
                  />
                  <span className="absolute inset-y-0 left-4 flex items-center text-slate-400 font-bold pointer-events-none text-sm">
                    جنيه
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
                  * هذا المبلغ مسجل بالدفاتر الحسابية الرسمية أو معلن بالمقرر الضريبي الشخصي.
                </p>
              </div>

              {/* QUICK PRESETS */}
              <div className="space-y-2 pt-1">
                <span className="text-xs font-bold text-slate-500 block">أمثلة سريعة للتجربة والتحقق:</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="preset_btn_40k"
                    type="button"
                    onClick={() => applyPreset(40000)}
                    className="px-3 py-2 text-xs font-bold bg-slate-50 hover:bg-slate-100 hover:text-slate-950 text-slate-700 rounded-lg border border-slate-200 transition-colors cursor-pointer text-center"
                  >
                    40,000 ج.م <span className="block text-[10px] text-[#10B981] font-medium">(معفاة بالكامل)</span>
                  </button>
                  <button
                    id="preset_btn_100k"
                    type="button"
                    onClick={() => applyPreset(100000)}
                    className="px-3 py-2 text-xs font-bold bg-slate-50 hover:bg-slate-100 hover:text-slate-950 text-slate-700 rounded-lg border border-slate-200 transition-colors cursor-pointer text-center"
                  >
                    100,000 ج.م <span className="block text-[10px] text-slate-400 font-normal">(أربع شرائح)</span>
                  </button>
                  <button
                    id="preset_btn_500k"
                    type="button"
                    onClick={() => applyPreset(500000)}
                    className="px-3 py-2 text-xs font-bold bg-slate-50 hover:bg-slate-100 hover:text-slate-950 text-slate-700 rounded-lg border border-slate-200 transition-colors cursor-pointer text-center"
                  >
                    500,000 ج.م <span className="block text-[10px] text-slate-400 font-normal">(ست شرائح)</span>
                  </button>
                  <button
                    id="preset_btn_1_5m"
                    type="button"
                    onClick={() => applyPreset(1500000)}
                    className="px-3 py-2 text-xs font-bold bg-slate-50 hover:bg-slate-100 hover:text-slate-950 text-slate-700 rounded-lg border border-slate-200 transition-colors cursor-pointer text-center"
                  >
                    1,500,000 ج.م <span className="block text-[10px] text-slate-400 font-normal">(الحد الأقصى 27.5%)</span>
                  </button>
                </div>
              </div>

              {/* SLIDER FOR RAPID ESTIMATES */}
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span className="font-bold">التعديل التفاعلي السريع</span>
                  <span className="font-mono font-bold text-slate-800 bg-[#38BDF8]/10 px-2 py-0.5 rounded text-xs">{formatCurrency(netProfitNumeric)} ج.م</span>
                </div>
                <input
                  id="profit_slider"
                  type="range"
                  min="0"
                  max="2000000"
                  step="10000"
                  value={netProfitNumeric > 2000000 ? 2000000 : netProfitNumeric}
                  onChange={(e) => setProfitInput(e.target.value)}
                  className="w-full accent-[#0F172A] bg-slate-200 h-2 rounded-lg cursor-pointer transition-colors"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>0</span>
                  <span>500k</span>
                  <span>1.2M</span>
                  <span>2M+</span>
                </div>
              </div>

              {/* RE-CALCULATE EMULATED BUTTON */}
              <button 
                type="button"
                id="recalculate_btn"
                onClick={() => setProfitInput("500000")}
                className="w-full py-3.5 bg-[#0F172A] hover:bg-slate-800 text-white rounded-lg font-bold text-sm transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-[#38BDF8]" />
                إعادة تعيين إلى 500,000 ج.م (مثال التوضيح)
              </button>

            </div>

            {/* BRACKET RULES REFERENCE CARD */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
              <h3 className="text-sm font-bold text-slate-700 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                <Info className="w-4 h-4 text-slate-500" />
                دليل الشرائح الضريبية المعتمد (2025)
              </h3>
              
              <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                {EGYPT_TAX_BRACKETS_2025.map((b) => {
                  let accentColor = "border-slate-300";
                  if (b.rate === 0) accentColor = "border-emerald-500 bg-emerald-50/20";
                  else if (b.rate >= 0.25) accentColor = "border-sky-500 bg-sky-50/20";
                  
                  return (
                    <div 
                      key={b.id} 
                      className={`flex justify-between items-center text-xs p-3 bg-slate-50 rounded-lg border-r-4 ${accentColor} transition-all`}
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-slate-800">{b.id}. {b.label.split(" (")[0]}</span>
                        <span className="text-[10px] text-slate-400">
                          {b.max === null 
                            ? `أكثر من ${formatCurrency(b.min)} ج.م` 
                            : `من ${formatCurrency(b.min + (b.min === 0 ? 1 : 1))} إلى ${formatCurrency(b.max)} ج.م`
                          }
                        </span>
                      </div>
                      <span className="font-bold text-slate-900 bg-white px-2.5 py-1 rounded border border-slate-200 shadow-3xs font-mono">
                        {b.rate * 100}% {b.rate === 0 ? "(معفاة)" : ""}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </section>

          {/* LEFT VIEW: RESULTS & EXPLANATION REPORT */}
          <section className="lg:col-span-7 space-y-6">
            
            {/* TAX BREAKDOWN CARD */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
              
              {/* CARD TOP SECTION: GEOMETRIC HERO */}
              <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50 rounded-t-xl flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-1">
                    نتائج التقرير الضريبي لعام 2025
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    ملخص حساب الوعاء
                  </h2>
                </div>
                <div className="text-right sm:text-left self-stretch sm:self-auto flex sm:flex-col justify-between items-center sm:items-start border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                  <p className="text-[10px] text-slate-400 font-medium uppercase mb-0.5">العملة الرسمية</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">الجنيه المصري (EGP)</p>
                </div>
              </div>

              {/* CORE METRICS AND BRACKET BRICKS */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* 2025 Progressive Brackets Breakdown Table */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-1">توزيع مبالغ الوعاء على الشرائح الضريبية المستهدفة</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium">
                    {taxResult.breakdown.map((calc) => {
                      const isActive = calc.taxableAmount > 0;
                      return (
                        <div 
                          key={calc.bracket.id}
                          className={`p-3.5 bg-white border rounded-lg flex justify-between items-center transition-all ${
                            isActive 
                              ? calc.bracket.rate === 0 
                                ? "bg-emerald-50/30 border-emerald-200" 
                                : "border-slate-200 bg-[#F1F5F9]/20"
                              : "border-slate-100 opacity-40"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#38BDF8]' : 'bg-slate-300'}`}></span>
                            <span className="text-xs text-slate-700">{calc.bracket.label.split(" (")[0]} ({calc.bracket.rate * 100}%)</span>
                          </div>
                          <span className={`font-mono text-xs ${isActive ? "font-bold text-slate-950" : "text-slate-400"}`}>
                            {formatCurrency(calc.tax)} ج.م
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* DASHED LINE SEPARATOR */}
                <div className="pt-2 border-t-2 border-dashed border-slate-200 space-y-4">
                  
                  {/* Total Tax Due Display */}
                  <div className="flex justify-between items-center text-lg sm:text-xl font-bold text-red-600 px-2">
                    <span>إجمالي الضريبة المستحقة للعام:</span>
                    <span className="font-mono text-2xl font-black">{formatCurrency(taxResult.totalTax)} ج.م</span>
                  </div>

                  {/* Net revenue AFTER tax */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 bg-emerald-50 rounded-xl border border-emerald-100 gap-2">
                    <span className="text-base sm:text-lg font-bold text-emerald-800">صافي الربح الفعلي بعد الضريبة:</span>
                    <span className="font-mono text-xl sm:text-2xl font-black text-emerald-800">
                      {formatCurrency(taxResult.netProfitAfterTax)} ج.م
                    </span>
                  </div>

                  {/* EFFECTIVE RATIO */}
                  {netProfitNumeric > 0 && (
                    <div className="flex justify-between items-center px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-600">
                      <span>النسبة الضريبية الفعلية المطبقة:</span>
                      <span className="bg-slate-200/80 px-2.5 py-1 rounded font-mono font-bold text-slate-900 text-sm">
                        {formatPercentage(taxResult.effectiveTaxRate)}
                      </span>
                    </div>
                  )}

                </div>

                {/* STRICT ARABIC STAMP REPORT BOX FOR FAST COPING */}
                <div className="bg-slate-950 text-slate-100 rounded-lg p-5 font-mono space-y-3 shadow-inner relative border border-slate-800">
                  <div className="absolute top-4 left-4 text-[9px] uppercase font-bold text-slate-500 border border-slate-800 rounded px-1.5 py-0.5 tracking-wider font-sans">
                    مستند استرشادي
                  </div>
                  
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                    <span className="w-2 h-2 rounded-full bg-[#38BDF8]"></span>
                    <h4 className="text-xs font-bold font-sans text-slate-300">
                      مخرجات التقرير المالي (التنسيق الرسمي لمصلحة الضرائب):
                    </h4>
                  </div>
                  
                  <div className="text-xs sm:text-sm space-y-2 leading-relaxed text-right font-mono text-slate-200">
                    <p className="flex justify-between md:justify-start gap-2">
                      <span className="text-slate-500 font-sans"> الوعاء الخاضع للضريبة:</span>
                      <span className="text-white font-bold">{formatCurrency(taxResult.netProfit)} جنيه</span>
                    </p>
                    
                    <div className="flex flex-col gap-1.5 bg-white/[0.03] p-3 rounded border border-white/[0.05] w-full text-xs">
                      <span className="text-slate-500 font-sans block decoration-dashed underline"> تفصيل حساب الشرائح:</span>
                      {taxResult.breakdown.filter(f => f.taxableAmount > 0).length === 0 ? (
                        <div className="text-[#38BDF8] font-sans">الربح يقع بالكامل ضمن الشريحة الأولى المعفاة (0%) ولا تُستحق أي ضريبة.</div>
                      ) : (
                        <div className="space-y-1">
                          {taxResult.breakdown.filter(f => f.taxableAmount > 0).map((b) => (
                            <div key={b.bracket.id} className="flex justify-between items-center text-slate-300 font-sans">
                              <span>
                                • {b.bracket.label.split(" (")[0]} ({b.bracket.rate * 100}%)
                              </span>
                              <span>
                                بوعاء <span className="font-mono text-[#38BDF8] font-bold">{formatCurrency(b.taxableAmount)}</span> ج.م ← ضريبة: <span className="font-mono text-amber-300 font-semibold">{formatCurrency(b.tax)}</span> ج.م
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <p className="flex justify-between md:justify-start gap-2 pt-2 border-t border-white/[0.06]">
                      <span className="text-slate-500 font-sans"> إجمالي الضريبة المستحقة:</span>
                      <span className="text-[#38BDF8] font-bold font-mono text-sm sm:text-base">{formatCurrency(taxResult.totalTax)} جنيه</span>
                    </p>
                    <p className="flex justify-between md:justify-start gap-2">
                      <span className="text-slate-500 font-sans"> صافي الربح بعد الضريبة:</span>
                      <span className="text-emerald-400 font-bold font-mono text-sm sm:text-base">{formatCurrency(taxResult.netProfitAfterTax)} جنيه</span>
                    </p>
                  </div>

                  {/* ACTION BUTTON TO COPY FORMULATED TEXT */}
                  <div className="pt-3 border-t border-slate-900 flex justify-end">
                    <button
                      id="copy_report_btn_sub"
                      onClick={handleCopyReport}
                      className={`px-3 py-2 rounded text-xs font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                        copied
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/20"
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          تم نسخ الصيغة!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          نسخ صيغة الحساب باللغة العربية
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </div>

              {/* UNIFIED ELECTRONIC REGISTER SYSTEM BAR (GEOMETRIC THEME BOTTOM BAR) */}
              <div className="p-4 sm:p-5 bg-slate-900 text-white text-[10px] uppercase sm:tracking-widest flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-center rounded-b-xl opacity-90 border-t border-slate-800 font-mono">
                <div className="flex gap-4">
                  <span>تاريخ العملية: {formattedDate}</span>
                  <span className="hidden sm:inline">رقم المرجع: #TX-91-2025</span>
                </div>
                <span>نظام المحاسبة الضريبي الإلكتروني الموحد لجمهورية مصر العربية</span>
              </div>

            </div>

            {/* BRIEF PROFESSIONAL KNOWLEDGE CARD */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 text-slate-700 text-xs leading-relaxed space-y-2">
              <h4 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
                <Briefcase className="w-4 h-4 text-slate-500" />
                توجيهات مصلحة الضرائب المصرية لأصحاب المهن والأنشطة:
              </h4>
              <p>
                تمت صياغة هذه الشاشة للأفراد والمهنيين بناءً على قانون الضرائب المصري لتمثيل التقسيم الرياضي الصحيح لشرائح الاستقطاع. يُقصد بالوعاء الخاضع للضريبة هو الإيراد الإجمالي المتولد من مزاولة النشاط التجاري أو المهني خلال العام المالي، بعد تنزيل كافة التكاليف والمصروفات المسجلة دفترياً أو المحددة حكماً طبقاً لتعليمات مصلحة الضرائب.
              </p>
            </div>

          </section>

        </main>

        {/* REGULATORY FOOTER AND DISCLAIMER */}
        <footer className="bg-white rounded-xl p-6 border border-slate-200 text-center text-slate-500 text-xs leading-relaxed space-y-2">
          <p className="font-medium text-slate-600">
            تنبيه: حاسبة التقدير الضريبي تمثل أداة إرشادية شخصية ولا تغني عن تقديم الإقرار الضريبي الرسمي عبر منظومة مصلحة الضرائب المصرية الإلكترونية المميكنة.
          </p>
          <p className="text-slate-400 text-[10px] font-mono">
            جميع الحقوق محفوظة © {new Date().getFullYear()} • حاسبة الضرائب الشخصية لعام 2025
          </p>
        </footer>

      </div>
    </div>
  );
}
