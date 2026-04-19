'use client';

import React from 'react';
import { useReactToPrint } from 'react-to-print';

interface PDFExportBtnProps {
  contentRef: React.RefObject<HTMLDivElement>;
}

export default function PDFExportBtn({ contentRef }: PDFExportBtnProps) {
  const handlePrint = useReactToPrint({
    contentRef: contentRef,
    documentTitle: 'Resume',
    // This removes the date/URL headers that browsers try to add to printed pages
    pageStyle: `
      @page { size: A4; margin: 0; }
      @media print { body { -webkit-print-color-adjust: exact; } }
    `,
  });

  return (
    <button
      onClick={handlePrint}
      className="absolute top-4 right-4 bg-gray-900 text-white px-4 py-2 rounded-md shadow-lg font-semibold hover:bg-gray-800 transition-colors z-10 flex items-center gap-2"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      Download PDF
    </button>
  );
}