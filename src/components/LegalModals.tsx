import React from 'react';
import { ShieldCheck, Lock, FileText, CheckCircle2, X, Cookie } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'aml' | 'cookies' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#031426]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white border border-[#182334]/15 rounded-[8px] max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-left text-[#182334]">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-[#182334]/10 flex items-center justify-between bg-[#F7F5EF]">
          <div className="flex items-center space-x-2.5">
            {type === 'privacy' && <Lock className="w-5 h-5 text-[#C9A15A]" />}
            {type === 'terms' && <FileText className="w-5 h-5 text-[#C9A15A]" />}
            {type === 'aml' && <ShieldCheck className="w-5 h-5 text-[#C9A15A]" />}
            {type === 'cookies' && <Cookie className="w-5 h-5 text-[#C9A15A]" />}
            <h3 className="text-xl font-normal text-[#182334] font-serif">
              {type === 'privacy' && 'Privacy Policy & Data Protection'}
              {type === 'terms' && 'Terms & Conditions of Strategic Engagement'}
              {type === 'aml' && 'Anti-Money Laundering (AML) & KYC Disclosure'}
              {type === 'cookies' && 'Cookie Policy & Notice'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#667085] hover:text-[#182334] rounded-[6px] hover:bg-[#182334]/5 text-sm cursor-pointer font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-[#667085] leading-relaxed">
          {type === 'privacy' && (
            <>
              <p className="text-[#182334]">
                CTrustGlobal is committed to safeguarding personal, institutional and corporate data in strict adherence to Canada’s <em>Personal Information Protection and Electronic Documents Act</em> (PIPEDA), European GDPR standards, and international best practices.
              </p>
              <h4 className="text-sm font-normal text-[#182334] font-serif pt-2">1. Collection of Information</h4>
              <p>
                In the context of strategic advisory, citizenship and residency solutions, and international business consultations, CTrustGlobal collects identification details, contact data, and project criteria strictly provided with explicit client consent.
              </p>
              <h4 className="text-sm font-normal text-[#182334] font-serif pt-2">2. Confidentiality & Security</h4>
              <p>
                All investor files and advisory records are held in strict confidence with bank-grade encryption protocols. No client information is ever sold, leased, or disclosed to unauthorized third parties.
              </p>
              <h4 className="text-sm font-normal text-[#182334] font-serif pt-2">3. Inquiries</h4>
              <p>
                For privacy compliance inquiries, contact our legal directorate at <strong>info@ctgs.ca</strong> or <strong>info@ctrustglobal.com</strong>.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p className="text-[#182334]">
                These terms govern interactions with CTrustGlobal through ctgs.ca and affiliated institutional advisory channels.
              </p>
              <h4 className="text-sm font-normal text-[#182334] font-serif pt-2">1. Scope of Strategic Advisory</h4>
              <p>
                Information provided on this site is for general briefing and informational purposes. Formal advisory engagements, representation for sovereign residency and citizenship, and cross-border commercial facilitation are formalized exclusively through bilateral Client Engagement Agreements.
              </p>
              <h4 className="text-sm font-normal text-[#182334] font-serif pt-2">2. Non-Broker-Dealer Disclaimer</h4>
              <p>
                CTrustGlobal is a strategic advisory firm and does not act as a registered broker-dealer or custodian of retail public funds. All investments and opportunities are evaluated on a bespoke advisory and strategic facilitation basis.
              </p>
              <h4 className="text-sm font-normal text-[#182334] font-serif pt-2">3. Jurisdiction</h4>
              <p>
                These terms are governed by the laws of Ontario, Canada, and applicable international treaties in the respective operating regions.
              </p>
            </>
          )}

          {type === 'aml' && (
            <>
              <p className="text-[#182334]">
                CTrustGlobal upholds uncompromising anti-money laundering (AML), counter-terrorist financing (CTF), and Know-Your-Customer (KYC) compliance frameworks.
              </p>
              <h4 className="text-sm font-normal text-[#182334] font-serif pt-2">1. Due Diligence Protocol</h4>
              <p>
                All applicants for global mobility programs, citizenship by investment, and cross-border investment syndications must undergo independent sovereign background checks and source-of-funds verification.
              </p>
              <h4 className="text-sm font-normal text-[#182334] font-serif pt-2">2. Zero Tolerance</h4>
              <p>
                CTrustGlobal maintains a zero-tolerance policy towards illicit capital flows and reserves the right to decline advisory services to any individual or entity failing international compliance screenings.
              </p>
            </>
          )}

          {type === 'cookies' && (
            <>
              <p className="text-[#182334]">
                CTrustGlobal uses minimal, privacy-centric cookies strictly necessary to ensure secure navigation, responsive language preferences, and optimal performance across modern web browsers.
              </p>
              <h4 className="text-sm font-normal text-[#182334] font-serif pt-2">1. Essential Cookies</h4>
              <p>
                Our cookies do not track personal identifying information across third-party networks. You can configure your browser settings to block or notify you about these cookies at any time.
              </p>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#F7F5EF] border-t border-[#182334]/10 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-[11px] text-[#667085]">
            <CheckCircle2 className="w-4 h-4 text-[#C9A15A]" />
            <span>CTrustGlobal Regulatory & Compliance Office</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#071B35] text-white rounded-[4px] text-xs font-semibold hover:bg-[#031426] transition-colors cursor-pointer"
          >
            Close Notice
          </button>
        </div>

      </div>
    </div>
  );
};
