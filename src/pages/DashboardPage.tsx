import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, Legend } from 'recharts';
import { HERITAGE_STATS_DATA } from '../data/dashboardData';
import { BarChart3, Database, ShieldCheck, Users, Mic, MapPin, AlertTriangle, ArrowRight, Download, RefreshCw, Layers } from 'lucide-react';
import { PAGE_THEMES } from '../utils/themeUtils';
import { useLanguage } from '../i18n';

interface DashboardPageProps {
  currentLanguage?: string;
}

const COLORS = ['#7A1C28', '#C59B27', '#C85A32', '#4A5568', '#2B6CB0', '#2C7A7B'];

export const DashboardPage: React.FC<DashboardPageProps> = () => {
  const { language, t, languageInfo } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState('All');
  const stats = HERITAGE_STATS_DATA;
  const theme = PAGE_THEMES['dashboard'];

  const filteredStates = selectedRegion === 'All'
    ? stats.byState
    : stats.byState.filter(s => s.region === selectedRegion);

  return (
    <div className="space-y-8 pb-16">
      {/* Thematic Ambient Banner */}
      <div className={`w-full ${theme.bannerBgClass} border-b border-[#D4C5B0]/70 py-8`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/10 text-slate-900 border border-slate-700/20 text-xs font-bold uppercase tracking-wider mb-2">
              <BarChart3 className="w-3.5 h-3.5 text-slate-800" />
              <span>SIH Heritage Intelligence & Preservation Telemetry</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1C1917] tracking-tight">
              {language === 'hi' ? 'राष्ट्रीय सांस्कृतिक धरोहर डैशबोर्ड' : 'National Heritage Analytics Dashboard'}
            </h1>
            <p className="font-serif-body text-xs sm:text-sm text-[#57534E] max-w-2xl mt-1">
              {language === 'hi' ? theme.heroTaglineHindi : theme.heroTagline}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-[#FFFDF9] border border-[#D4C5B0] rounded-xl text-xs font-bold text-[#1C1917] hover:bg-[#EADBCE]/60 transition-colors shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-[#7A1C28]" />
              <span>Export Dossier</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* KPI Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-5 shadow-2xs space-y-1 text-left">
            <div className="flex items-center justify-between text-[#7A1C28]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#57534E]">Total Records</span>
              <Database className="w-4 h-4" />
            </div>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
              {stats.totalRecords.toLocaleString()}
            </p>
            <span className="text-[10px] font-mono text-emerald-600 font-semibold block">+14% YoY Digitization</span>
          </div>

          <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-5 shadow-2xs space-y-1 text-left">
            <div className="flex items-center justify-between text-[#7A1C28]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#57534E]">Verified Records</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#7A1C28]">
              {stats.verifiedRecords.toLocaleString()}
            </p>
            <span className="text-[10px] font-mono text-stone-500 block">78.6% Provenance Rate</span>
          </div>

          <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-5 shadow-2xs space-y-1 text-left">
            <div className="flex items-center justify-between text-[#C2671A]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#57534E]">Oral Histories</span>
              <Mic className="w-4 h-4" />
            </div>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#C2671A]">
              {stats.oralHistories.toLocaleString()}
            </p>
            <span className="text-[10px] font-mono text-stone-500 block">Field Audio Ballads</span>
          </div>

          <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-5 shadow-2xs space-y-1 text-left">
            <div className="flex items-center justify-between text-[#7A1C28]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#57534E]">Community Logs</span>
              <Users className="w-4 h-4" />
            </div>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
              {stats.communityContributions.toLocaleString()}
            </p>
            <span className="text-[10px] font-mono text-stone-500 block">Open Crowdsourced</span>
          </div>

          <div className="bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-5 shadow-2xs space-y-1 col-span-2 sm:col-span-1 text-left">
            <div className="flex items-center justify-between text-[#7A1C28]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#57534E]">Coverage</span>
              <MapPin className="w-4 h-4" />
            </div>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
              {stats.statesCovered} States
            </p>
            <span className="text-[10px] font-mono text-stone-500 block">{stats.languagesCovered} Indigenous Tongues</span>
          </div>
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          {/* Chart 1: Records by State with Region Filter */}
          <div className="lg:col-span-7 bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-heading text-base font-bold text-[#1C1917]">
                  State-Wise Digitization Volume
                </h3>
                <p className="text-xs text-[#57534E]">Heritage cataloged across priority circles</p>
              </div>
              <div className="flex items-center gap-1 bg-[#FAF7F2] p-1 rounded-lg border border-[#D4C5B0] text-xs font-semibold">
                {['All', 'North', 'South', 'West', 'East'].map(r => (
                  <button
                    key={r}
                    onClick={() => setSelectedRegion(r)}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      selectedRegion === r ? 'bg-[#7A1C28] text-white font-bold' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredStates} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                  <XAxis dataKey="state" angle={-25} textAnchor="end" interval={0} tick={{ fontSize: 10, fill: '#57534E' }} />
                  <YAxis tick={{ fontSize: 10, fill: '#57534E' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FAF7F2', borderColor: '#D4C5B0', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Bar dataKey="count" fill="#7A1C28" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Category Breakdown Donut */}
          <div className="lg:col-span-5 bg-[#FFFDF9] border-2 border-[#D4C5B0] rounded-2xl p-6 shadow-xs space-y-4">
            <div>
              <h3 className="font-heading text-base font-bold text-[#1C1917]">
                Heritage Type Distribution
              </h3>
              <p className="text-xs text-[#57534E]">Tangible monuments vs living cultural expressions</p>
            </div>

            <div className="h-64 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.byCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="count"
                    nameKey="category"
                  >
                    {stats.byCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FAF7F2', borderColor: '#D4C5B0', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
