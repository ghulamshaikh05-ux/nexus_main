import React from 'react';
import { X, Download, Edit, MessageSquare } from 'lucide-react';
import { Button } from './Button';
import { Badge } from './Badge';

interface DocumentPreviewProps {
  document: {
    id: string;
    name: string;
    type: string;
    size: string;
    lastModified: string;
    shared: boolean;
    url: string;
    ownerId: string;
    processingStatus?: 'pending' | 'processing' | 'completed' | 'failed';
    annotations?: string[];
  };
  onClose: () => void;
  onEdit: () => void;
  onAnnotate: () => void;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  document,
  onClose,
  onEdit,
  onAnnotate,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{document.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary">{document.type}</Badge>
              <span className="text-sm text-gray-500">{document.size}</span>
              {document.processingStatus && (
                <Badge
                  variant={
                    document.processingStatus === 'completed' ? 'success' :
                    document.processingStatus === 'failed' ? 'error' : 'warning'
                  }
                >
                  {document.processingStatus}
                </Badge>
              )}
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {/* Document Preview Area */}
          <div className="bg-gray-50 rounded-lg p-8 text-center mb-6">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-gray-600">Document preview not available</p>
            <p className="text-sm text-gray-500 mt-1">Click download to view the full document</p>
          </div>

          {/* Annotations */}
          {document.annotations && document.annotations.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Annotations</h3>
              <div className="space-y-2">
                {document.annotations.map((annotation, index) => (
                  <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="text-sm text-gray-700">{annotation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t border-gray-200">
          <div className="flex gap-2">
            <Button variant="outline" leftIcon={<Download size={16} />}>
              Download
            </Button>
            <Button variant="outline" leftIcon={<Edit size={16} />} onClick={onEdit}>
              Edit
            </Button>
            <Button variant="outline" leftIcon={<MessageSquare size={16} />} onClick={onAnnotate}>
              Annotate
            </Button>
          </div>
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
};
