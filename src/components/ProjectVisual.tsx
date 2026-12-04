import { memo } from 'react';
import type { ProjectVisualKey } from '../data/types';

interface ProjectVisualProps {
  visualKey: ProjectVisualKey;
  title: string;
}

export const ProjectVisual = memo(function ProjectVisual({ visualKey, title }: ProjectVisualProps) {
  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F2F5F9]"
      role="img"
      aria-label={`${title} technical architecture graphic`}
    >
      {visualKey === 'careerpath' && (
        <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
          <rect width="400" height="250" fill="#F2F5F9" />
          <path d="M0 50H400M0 100H400M0 150H400M0 200H400" stroke="#E3E8EF" strokeWidth="1" />
          <path d="M80 0V250M160 0V250M240 0V250M320 0V250" stroke="#E3E8EF" strokeWidth="1" />
          {/* Decision Tree Architecture */}
          <path d="M200 52L118 118M200 52L282 118" stroke="#4169A1" strokeWidth="1.75" />
          <path d="M118 118L76 188M118 118L158 188" stroke="#26364B" strokeWidth="1.4" strokeOpacity="0.65" />
          <path d="M282 118L242 188M282 118L324 188" stroke="#4169A1" strokeWidth="1.75" />
          {/* Highlighted Explainable Path */}
          <path d="M200 52L282 118L324 188" stroke="#101B2D" strokeWidth="2.4" />
          {/* Root Node */}
          <rect x="172" y="34" width="56" height="36" rx="6" fill="#101B2D" />
          <rect x="184" y="48" width="32" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="190" y="56" width="20" height="3" rx="1.5" fill="#8CB0DF" />
          {/* Mid Nodes */}
          <rect x="92" y="102" width="52" height="32" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="104" y="116" width="28" height="4" rx="2" fill="#26364B" fillOpacity="0.6" />
          <rect x="256" y="102" width="52" height="32" rx="6" fill="#4169A1" />
          <rect x="268" y="116" width="28" height="4" rx="2" fill="#FFFFFF" />
          {/* Leaf Nodes */}
          <circle cx="76" cy="192" r="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="158" cy="192" r="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="242" cy="192" r="14" fill="#FFFFFF" stroke="#4169A1" strokeWidth="1.5" />
          <circle cx="324" cy="192" r="16" fill="#101B2D" />
          <circle cx="324" cy="192" r="6" fill="#FFFFFF" />
          {/* SHAP Attribution Bars */}
          <rect x="28" y="40" width="44" height="5" rx="2" fill="#4169A1" fillOpacity="0.8" />
          <rect x="28" y="52" width="30" height="5" rx="2" fill="#26364B" fillOpacity="0.4" />
          <rect x="28" y="64" width="36" height="5" rx="2" fill="#4169A1" fillOpacity="0.5" />
        </svg>
      )}

      {visualKey === 'rteed' && (
        <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
          <rect width="400" height="250" fill="#101B2D" />
          <path d="M0 125H400" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
          <path d="M200 0V250" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
          {/* Optical Vision Frame */}
          <rect x="52" y="42" width="132" height="166" rx="8" stroke="#4169A1" strokeWidth="1.5" strokeOpacity="0.8" />
          <path d="M52 68V42H78M158 42H184V68M52 182V208H78M158 208H184V182" stroke="#FFFFFF" strokeWidth="2" />
          {/* Facial Geometry Landmarks */}
          <ellipse cx="118" cy="122" rx="34" ry="44" stroke="#8CB0DF" strokeWidth="1.4" strokeDasharray="4 4" />
          <circle cx="104" cy="112" r="3" fill="#FFFFFF" />
          <circle cx="132" cy="112" r="3" fill="#FFFFFF" />
          <circle cx="118" cy="128" r="2.5" fill="#8CB0DF" />
          <path d="M106 142C112 147 124 147 130 142" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          {/* Biometric Stress Telemetry Waveform */}
          <rect x="210" y="42" width="140" height="166" rx="8" fill="#18273E" stroke="#FFFFFF" strokeOpacity="0.1" />
          <path
            d="M224 134L240 134L250 96L262 154L274 114L286 134L300 134L312 106L324 142L336 134"
            stroke="#8CB0DF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="226" y="64" width="54" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="226" y="76" width="82" height="4" rx="2" fill="#4169A1" />
          <rect x="226" y="176" width="32" height="14" rx="3" fill="#4169A1" fillOpacity="0.45" />
          <rect x="264" y="176" width="32" height="14" rx="3" fill="#FFFFFF" fillOpacity="0.16" />
          <rect x="302" y="176" width="32" height="14" rx="3" fill="#FFFFFF" fillOpacity="0.1" />
        </svg>
      )}

      {visualKey === 'travai' && (
        <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
          <rect width="400" height="250" fill="#F4F6FA" />
          {/* Architectural Horizon & Route Curves */}
          <circle cx="290" cy="125" r="78" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="290" cy="125" r="52" stroke="#4169A1" strokeWidth="1.2" strokeOpacity="0.5" strokeDasharray="3 4" />
          <path d="M56 178C118 92 216 74 334 118" stroke="#4169A1" strokeWidth="2" />
          <circle cx="56" cy="178" r="5" fill="#101B2D" />
          <circle cx="196" cy="100" r="6" fill="#4169A1" />
          <circle cx="334" cy="118" r="5" fill="#101B2D" />
          {/* Property Operations & Reservation Modules */}
          <rect x="44" y="42" width="136" height="92" rx="8" fill="#FFFFFF" stroke="#E3E8EF" strokeWidth="1.5" />
          <rect x="60" y="58" width="48" height="6" rx="2" fill="#101B2D" />
          <rect x="60" y="72" width="104" height="1" fill="#E3E8EF" />
          <rect x="60" y="84" width="28" height="32" rx="4" fill="#EEF3F9" stroke="#4169A1" strokeOpacity="0.35" />
          <rect x="96" y="84" width="28" height="32" rx="4" fill="#101B2D" />
          <rect x="132" y="84" width="28" height="32" rx="4" fill="#4169A1" fillOpacity="0.25" />
          {/* Analytics Summary Card */}
          <rect x="208" y="152" width="144" height="58" rx="8" fill="#101B2D" />
          <rect x="224" y="170" width="14" height="24" rx="2" fill="#4169A1" />
          <rect x="244" y="164" width="14" height="30" rx="2" fill="#8CB0DF" />
          <rect x="264" y="176" width="14" height="18" rx="2" fill="#4169A1" />
          <rect x="284" y="160" width="14" height="34" rx="2" fill="#FFFFFF" />
          <rect x="304" y="168" width="32" height="5" rx="2" fill="#FFFFFF" fillOpacity="0.65" />
          <rect x="304" y="179" width="22" height="4" rx="2" fill="#8CB0DF" />
        </svg>
      )}

      {visualKey === 'sentinel' && (
        <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
          <rect width="400" height="250" fill="#152236" />
          {/* Precision Optical Aperture & Detection Grid */}
          <circle cx="200" cy="125" r="88" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />
          <circle cx="200" cy="125" r="62" stroke="#4169A1" strokeWidth="1.5" />
          <circle cx="200" cy="125" r="34" stroke="#8CB0DF" strokeWidth="1.5" strokeDasharray="6 4" />
          <path d="M200 24V56M200 194V226M98 125H130M270 125H302" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Detection Bounding Frame */}
          <rect x="148" y="80" width="104" height="90" rx="4" stroke="#FFFFFF" strokeWidth="1.4" strokeOpacity="0.85" />
          <path d="M148 96V80H164M236 80H252V96M148 154V170H164M236 170H252V154" stroke="#8CB0DF" strokeWidth="2.5" />
          {/* Center Reticle */}
          <circle cx="200" cy="125" r="5" fill="#FFFFFF" />
          {/* Telemetry Channels */}
          <rect x="36" y="42" width="56" height="4" rx="2" fill="#8CB0DF" fillOpacity="0.8" />
          <rect x="36" y="52" width="38" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.35" />
          <rect x="312" y="196" width="52" height="14" rx="3" fill="#4169A1" fillOpacity="0.45" stroke="#8CB0DF" strokeOpacity="0.6" />
        </svg>
      )}

      {visualKey === 'legacyiq' && (
        <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
          <rect width="400" height="250" fill="#F2F5F9" />
          {/* Layered Isometric Architectural Plates */}
          <path d="M200 156L318 192L200 226L82 192L200 156Z" fill="#101B2D" />
          <path d="M200 112L318 148L200 182L82 148L200 112Z" fill="#26364B" fillOpacity="0.88" stroke="#4169A1" strokeWidth="1.2" />
          <path d="M200 68L318 104L200 138L82 104L200 68Z" fill="#4169A1" fillOpacity="0.22" stroke="#4169A1" strokeWidth="1.5" />
          <path d="M200 28L318 64L200 98L82 64L200 28Z" fill="#FFFFFF" stroke="#101B2D" strokeWidth="1.5" />
          {/* Vertical Dependency Stanchions */}
          <path d="M200 64V192M140 82V174M260 82V174" stroke="#4169A1" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="200" cy="64" r="4.5" fill="#101B2D" />
          <circle cx="140" cy="82" r="3.5" fill="#4169A1" />
          <circle cx="260" cy="82" r="3.5" fill="#4169A1" />
          <circle cx="200" cy="148" r="4.5" fill="#FFFFFF" />
        </svg>
      )}

      {visualKey === 'xplain' && (
        <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
          <rect width="400" height="250" fill="#F7F8FA" />
          {/* Structured Freight Container Terminal Grid */}
          <path d="M36 44H364M36 206H364" stroke="#CBD5E1" strokeWidth="1.2" />
          {/* Left Container Bays */}
          <rect x="44" y="64" width="64" height="22" rx="3" fill="#101B2D" />
          <rect x="44" y="94" width="64" height="22" rx="3" fill="#4169A1" />
          <rect x="44" y="124" width="64" height="22" rx="3" fill="#26364B" />
          <rect x="44" y="154" width="64" height="22" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          {/* Center Logistics Flow Axis */}
          <path d="M126 75H184L216 115H274" stroke="#4169A1" strokeWidth="2" />
          <path d="M126 135H184L216 165H274" stroke="#101B2D" strokeWidth="1.6" strokeDasharray="4 4" />
          <rect x="170" y="94" width="60" height="62" rx="6" fill="#FFFFFF" stroke="#101B2D" strokeWidth="1.6" />
          <circle cx="200" cy="125" r="14" fill="#4169A1" fillOpacity="0.18" stroke="#4169A1" strokeWidth="1.6" />
          <circle cx="200" cy="125" r="4.5" fill="#101B2D" />
          {/* Right Dispatch Lanes */}
          <rect x="292" y="64" width="64" height="22" rx="3" fill="#FFFFFF" stroke="#4169A1" strokeWidth="1.4" />
          <rect x="292" y="94" width="64" height="22" rx="3" fill="#101B2D" />
          <rect x="292" y="124" width="64" height="22" rx="3" fill="#4169A1" fillOpacity="0.75" />
          <rect x="292" y="154" width="64" height="22" rx="3" fill="#26364B" />
        </svg>
      )}

      {visualKey === 'academix' && (
        <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
          <rect width="400" height="250" fill="#F2F5F9" />
          {/* Academic Collaboration Network */}
          <path d="M116 84L200 125L288 80M116 172L200 125L288 172M116 84V172M288 80V172" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M116 84L200 125L288 80" stroke="#4169A1" strokeWidth="1.8" />
          {/* Center Hub */}
          <rect x="166" y="95" width="68" height="60" rx="8" fill="#101B2D" />
          <rect x="180" y="113" width="40" height="5" rx="2" fill="#FFFFFF" />
          <rect x="180" y="124" width="28" height="4" rx="2" fill="#8CB0DF" />
          <rect x="180" y="134" width="34" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
          {/* Peer Nodes */}
          <rect x="74" y="60" width="58" height="42" rx="6" fill="#FFFFFF" stroke="#4169A1" strokeWidth="1.5" />
          <rect x="86" y="75" width="34" height="4" rx="2" fill="#26364B" />
          <rect x="86" y="85" width="22" height="3" rx="1.5" fill="#94A3B8" />
          <rect x="268" y="56" width="58" height="42" rx="6" fill="#FFFFFF" stroke="#4169A1" strokeWidth="1.5" />
          <rect x="280" y="71" width="34" height="4" rx="2" fill="#26364B" />
          <rect x="280" y="81" width="22" height="3" rx="1.5" fill="#94A3B8" />
          <rect x="74" y="152" width="58" height="42" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="86" y="167" width="34" height="4" rx="2" fill="#26364B" fillOpacity="0.7" />
          <rect x="268" y="152" width="58" height="42" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="280" y="167" width="34" height="4" rx="2" fill="#26364B" fillOpacity="0.7" />
        </svg>
      )}

      {visualKey === 'careerfluence' && (
        <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
          <rect width="400" height="250" fill="#F4F6FA" />
          {/* Multi-Stage Educational Pathway Flow */}
          <path d="M96 125H168" stroke="#101B2D" strokeWidth="2" />
          <path d="M168 125C204 125 204 68 242 68H298" stroke="#4169A1" strokeWidth="2" />
          <path d="M168 125H298" stroke="#101B2D" strokeWidth="2" />
          <path d="M168 125C204 125 204 182 242 182H298" stroke="#94A3B8" strokeWidth="1.6" />
          {/* Stage 1: 10th Foundation */}
          <rect x="42" y="98" width="58" height="54" rx="6" fill="#101B2D" />
          <rect x="54" y="116" width="34" height="5" rx="2" fill="#FFFFFF" />
          <rect x="54" y="128" width="22" height="4" rx="2" fill="#8CB0DF" />
          {/* Stage 2: Stream Selector */}
          <circle cx="168" cy="125" r="16" fill="#FFFFFF" stroke="#4169A1" strokeWidth="2" />
          <circle cx="168" cy="125" r="6" fill="#4169A1" />
          {/* Stage 3: Graduation & Govt Career Pathways */}
          <rect x="292" y="48" width="66" height="40" rx="6" fill="#4169A1" />
          <rect x="304" y="64" width="42" height="4" rx="2" fill="#FFFFFF" />
          <rect x="304" y="73" width="26" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.65" />
          <rect x="292" y="105" width="66" height="40" rx="6" fill="#FFFFFF" stroke="#101B2D" strokeWidth="1.5" />
          <rect x="304" y="121" width="42" height="4" rx="2" fill="#101B2D" />
          <rect x="304" y="130" width="26" height="3" rx="1.5" fill="#687385" />
          <rect x="292" y="162" width="66" height="40" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="304" y="178" width="42" height="4" rx="2" fill="#26364B" />
          <rect x="304" y="187" width="26" height="3" rx="1.5" fill="#94A3B8" />
        </svg>
      )}

      {visualKey === 'unify' && (
        <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
          <rect width="400" height="250" fill="#F2F5F9" />
          {/* Campus Community & Resource Cards Layout */}
          <rect x="46" y="40" width="144" height="170" rx="8" fill="#FFFFFF" stroke="#E3E8EF" strokeWidth="1.5" />
          <rect x="62" y="58" width="70" height="6" rx="2" fill="#101B2D" />
          <rect x="62" y="72" width="112" height="36" rx="5" fill="#F7F8FA" stroke="#E3E8EF" />
          <rect x="72" y="84" width="68" height="4" rx="2" fill="#26364B" />
          <rect x="72" y="94" width="48" height="3" rx="1.5" fill="#94A3B8" />
          <rect x="62" y="118" width="112" height="36" rx="5" fill="#EEF3F9" stroke="#4169A1" strokeOpacity="0.4" />
          <rect x="72" y="130" width="76" height="4" rx="2" fill="#101B2D" />
          <rect x="72" y="140" width="52" height="3" rx="1.5" fill="#4169A1" />
          <rect x="62" y="164" width="112" height="30" rx="5" fill="#F7F8FA" stroke="#E3E8EF" />
          {/* Connected Campus Mesh */}
          <rect x="210" y="40" width="144" height="78" rx="8" fill="#101B2D" />
          <circle cx="244" cy="79" r="10" fill="#4169A1" />
          <circle cx="284" cy="67" r="7" fill="#FFFFFF" fillOpacity="0.85" />
          <circle cx="318" cy="89" r="9" fill="#8CB0DF" />
          <path d="M244 79L284 67L318 89L244 79Z" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.4" />
          <rect x="210" y="132" width="144" height="78" rx="8" fill="#FFFFFF" stroke="#E3E8EF" strokeWidth="1.5" />
          <rect x="226" y="150" width="56" height="5" rx="2" fill="#101B2D" />
          <rect x="226" y="164" width="112" height="4" rx="2" fill="#CBD5E1" />
          <rect x="226" y="176" width="90" height="4" rx="2" fill="#CBD5E1" />
          <rect x="226" y="188" width="44" height="8" rx="3" fill="#4169A1" />
        </svg>
      )}
    </div>
  );
});
