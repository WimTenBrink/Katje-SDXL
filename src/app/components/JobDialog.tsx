import React, { useState } from 'react';
import { Job, JobStatus, JobPriority } from '../../types';
import { Dialog, CopyableText, Treeview } from './Controls';
import { ImageViewer } from './ImageViewer';
import { MarkdownViewer } from './MarkdownViewer';

interface JobDialogProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
}

export const JobDialog: React.FC<JobDialogProps> = ({ job, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'result' | 'original' | 'error' | 'raw_req' | 'raw_res'>('result');

  if (!job) return null;

  const tabs = [
    { id: 'result', label: 'Result' },
    { id: 'original', label: 'Original Data' },
    { id: 'raw_req', label: 'Raw Request' },
    { id: 'raw_res', label: 'Raw Response' },
  ];

  if (job.status === JobStatus.FAILED) {
    tabs.splice(2, 0, { id: 'error', label: 'Error' });
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'result':
        if (!job.result) return <div className="p-8 text-center text-[#9ca3af]">No result yet. Job status: {job.status}</div>;
        if (job.resultType === 'image') return <ImageViewer src={job.result} />;
        if (job.resultType === 'markdown') return <MarkdownViewer content={job.result} />;
        if (job.resultType === 'json') return <Treeview data={job.result} depth={0} />;
        return <CopyableText text={String(job.result)} className="h-[60vh]" />;

      case 'original':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-[#a78bfa]">Prompt Data</h3>
            <Treeview data={job.promptData || {}} />
            <h3 className="text-lg font-medium text-[#a78bfa] mt-6">System Instructions</h3>
            <CopyableText text={job.promptData?.systemInstructions || 'N/A'} className="h-64" />
          </div>
        );

      case 'error':
        return (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6">
            <h3 className="text-red-400 font-bold mb-2">Detailed Error</h3>
            <pre className="text-sm text-red-200 whitespace-pre-wrap">{job.error}</pre>
          </div>
        );

      case 'raw_req':
        return <CopyableText text={job.rawRequest || 'N/A'} className="h-[60vh]" />;

      case 'raw_res':
        return <CopyableText text={job.rawResponse || 'N/A'} className="h-[60vh]" />;

      default:
        return null;
    }
  };

  return (
    <Dialog 
      isOpen={isOpen} 
      onClose={onClose} 
      title={`Job: ${job.name} (#${job.id.slice(0, 8)})`}
    >
      <div className="flex flex-col h-full gap-4">
        {/* Tabs */}
        <div className="flex gap-1 border-b border-[#2d243a]">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === tab.id ? 'text-[#a78bfa] border-b-2 border-[#a78bfa]' : 'text-[#9ca3af] hover:text-[#e6e1f0] hover:bg-[#2d243a]/30'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-auto min-h-0">
          {renderContent()}
        </div>
      </div>
    </Dialog>
  );
};
