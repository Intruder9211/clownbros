'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

/** Small try-it-yourself version of the approval step. Nothing is sent anywhere. */
export default function ApprovalDemo() {
  const [approved, setApproved] = useState(false);

  return (
    <div className="rounded-2xl bg-[#F2EFE7] text-[#171817] p-5">
      <span className="text-xs text-[#6B6A65]">Example draft</span>
      <p className="mt-1.5 font-display text-base sm:text-lg leading-snug">
        “Thanks for your enquiry. Here is the quote you asked for.”
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setApproved((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-display font-medium transition-colors ${
            approved ? 'border border-[#171817]/25 hover:border-[#171817]' : 'bg-[#171817] text-[#F2EFE7] hover:bg-[#3154D9]'
          }`}
        >
          {approved ? 'Undo' : 'Approve and send'}
        </button>
        <span role="status" className="inline-flex items-center gap-1.5 text-sm">
          {approved ? (
            <>
              <Check className="w-4 h-4 text-[#3154D9]" aria-hidden="true" /> Approved by you
            </>
          ) : (
            'Waiting for your OK'
          )}
        </span>
      </div>
    </div>
  );
}
