import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

/**
 * Unobtrusive collapsible owner guide for updating prices & offers via Google Sheets.
 */
export function OwnerSheetGuide() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-10 border-t border-[#0E0E0E]/12 pt-5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A453B] hover:text-[#0E0E0E] cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-[#7D5E22]"
      >
        <span>Owner guide: how to update prices &amp; offer banner</span>
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-4 bg-[#EDE4D3] border border-[#0E0E0E]/12 p-5 sm:p-6 text-sm text-[#0E0E0E] space-y-3 max-w-2xl">
          <p className="font-medium">No coding needed — edit your price list in Google Sheets:</p>
          <ol className="list-decimal pl-5 space-y-2 text-[#4A453B] text-xs sm:text-sm leading-relaxed">
            <li>
              Create a Google Sheet with these column headers in Row 1:{' '}
              <span className="font-mono text-[#0E0E0E]">type, name, category, price, popular, note</span>
            </li>
            <li>
              Add one row per service (for example:{' '}
              <span className="font-mono text-[#0E0E0E]">service, Haircut women, Women, 500, yes,</span>).
            </li>
            <li>
              To update the offer banner, add one row with{' '}
              <span className="font-mono text-[#0E0E0E]">type</span> set to{' '}
              <span className="font-mono text-[#0E0E0E]">offer</span>, put the headline in{' '}
              <span className="font-mono text-[#0E0E0E]">name</span>, and the short line in{' '}
              <span className="font-mono text-[#0E0E0E]">note</span>.
            </li>
            <li>
              Click <strong className="text-[#0E0E0E]">File → Share → Publish to web</strong>, choose{' '}
              <strong className="text-[#0E0E0E]">CSV</strong>, and copy the link.
            </li>
            <li>
              Paste that link into <code className="font-mono text-[#0E0E0E]">googleSheetCsvUrl</code> in{' '}
              <code className="font-mono text-[#0E0E0E]">src/config/salonConfig.ts</code>. If the sheet ever fails to load, the default prices stay visible automatically.
            </li>
          </ol>
        </div>
      )}
    </div>
  );
}
