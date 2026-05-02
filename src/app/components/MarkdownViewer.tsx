import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download, FileText, Check, Copy } from 'lucide-react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

interface MarkdownViewerProps {
  content: string;
}

export const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ content }) => {
  const exportPDF = async () => {
    const element = document.getElementById('markdown-content');
    if (!element) return;
    
    const canvas = await html2canvas(element, { backgroundColor: '#ffffff', scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('document.pdf');
  };

  const exportMarkdown = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'document.md';
    link.click();
  };

  return (
    <div className="flex flex-col h-full bg-[#111] rounded-lg border border-[#2d243a] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-[#2d243a]/50 border-b border-[#2d243a]">
        <div className="flex items-center gap-2 text-sm text-[#a78bfa]">
          <FileText className="w-4 h-4" />
          <span>Markdown Document</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={exportMarkdown}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-[#2d243a] hover:bg-[#3d3151] rounded transition-colors"
          >
            <Download className="w-3 h-3" />
            <span>MD</span>
          </button>
          <button 
            onClick={exportPDF}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-[#2d243a] hover:bg-[#3d3151] rounded transition-colors"
          >
            <Download className="w-3 h-3" />
            <span>PDF</span>
          </button>
        </div>
      </div>
      
      <div id="markdown-content" className="flex-1 overflow-auto p-8 markdown-body bg-[#1a1625] prose prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
};
