import React from 'react';
import { VerificationStatus } from '../../types';
import { ShieldCheck, Users, Cpu } from 'lucide-react';
import { useLanguage, getLocalizedVerification } from '../../i18n';

interface ProvenanceBadgeProps {
  status: VerificationStatus;
  provenance?: string;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
}

export const ProvenanceBadge: React.FC<ProvenanceBadgeProps> = ({
  status,
  provenance,
  size = 'md',
  showDetails = false,
}) => {
  const { language } = useLanguage();
  const label = getLocalizedVerification(status, language);

  if (status === 'VERIFIED') {
    return (
      <div className="inline-flex flex-col gap-0.5" id="provenance-badge-verified">
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-[#7A1C28]/10 text-[#7A1C28] border border-[#7A1C28]/25 ${
            size === 'sm' ? 'px-2 py-0.5 text-xs' : size === 'lg' ? 'px-3.5 py-1.5 text-sm' : 'px-2.5 py-1 text-xs'
          }`}
        >
          <ShieldCheck className={size === 'sm' ? 'w-3 h-3 text-[#7A1C28]' : 'w-3.5 h-3.5 text-[#7A1C28]'} />
          <span>{label}</span>
        </span>
        {showDetails && provenance && (
          <span className="text-[11px] text-[#57534E] font-serif-body italic pl-1">
            {provenance}
          </span>
        )}
      </div>
    );
  }

  if (status === 'COMMUNITY') {
    return (
      <div className="inline-flex flex-col gap-0.5" id="provenance-badge-community">
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-[#C2671A]/10 text-[#C2671A] border border-[#C2671A]/30 ${
            size === 'sm' ? 'px-2 py-0.5 text-xs' : size === 'lg' ? 'px-3.5 py-1.5 text-sm' : 'px-2.5 py-1 text-xs'
          }`}
        >
          <Users className={size === 'sm' ? 'w-3 h-3 text-[#C2671A]' : 'w-3.5 h-3.5 text-[#C2671A]'} />
          <span>{label}</span>
        </span>
        {showDetails && (
          <span className="text-[11px] text-[#57534E] font-serif-body italic pl-1">
            {language === 'hi' ? 'अकादमिक समीक्षाधीन' : 'Under Academic Peer Review'}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col gap-0.5" id="provenance-badge-ai">
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-blue-50 text-blue-800 border border-blue-200 ${
          size === 'sm' ? 'px-2 py-0.5 text-xs' : size === 'lg' ? 'px-3.5 py-1.5 text-sm' : 'px-2.5 py-1 text-xs'
        }`}
      >
        <Cpu className={size === 'sm' ? 'w-3 h-3 text-blue-700' : 'w-3.5 h-3.5 text-blue-700'} />
        <span>{label}</span>
      </span>
      {showDetails && (
        <span className="text-[11px] text-[#57534E] font-serif-body italic pl-1">
          {language === 'hi' ? 'अभिलेखीय संदर्भों पर आधारित एआई मॉडल' : 'Model based on archival texts'}
        </span>
      )}
    </div>
  );
};
