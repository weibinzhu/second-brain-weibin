'use client';

import { useEffect } from 'react';
import { X, FileText, MessageSquare, Lightbulb, Bookmark, CheckSquare, Calendar, Tag, ExternalLink } from 'lucide-react';
import { Memory, MemoryType } from '@/types';
import { memoryTypeLabels, memoryTypeColors } from '@/data/memories';
import { cn, formatDateFull } from '@/lib/utils';

const typeIcons: Record<MemoryType, typeof FileText> = {
  conversation: MessageSquare,
  note: FileText,
  idea: Lightbulb,
  bookmark: Bookmark,
  task: CheckSquare
};

interface MemoryDetailProps {
  memory: Memory | null;
  onClose: () => void;
}

export function MemoryDetail({ memory, onClose }: MemoryDetailProps) {
  // Lock body scroll when open
  useEffect(() => {
    if (memory) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [memory]);

  if (!memory) return null;

  const Icon = typeIcons[memory.type];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-card shadow-2xl transform animate-fade-in overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b shrink-0">
          <div className="flex items-center gap-3">
            <div className={cn(
              'p-2 rounded-lg',
              memoryTypeColors[memory.type]
            )}>
              <Icon className="w-5 h-5" />
            </div>
            <span className="font-medium">
              {memoryTypeLabels[memory.type]}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <h1 className="text-2xl font-bold text-foreground mb-6">
            {memory.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{formatDateFull(memory.date)}</span>
            </div>

            {memory.source && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ExternalLink className="w-4 h-4" />
                <span>{memory.source}</span>
              </div>
            )}
          </div>

          {/* Tags */}
          {memory.tags.length > 0 && (
            <div className="flex items-start gap-3 mb-6">
              <Tag className="w-4 h-4 text-muted-foreground mt-1" />
              <div className="flex flex-wrap gap-2">
                {memory.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm bg-muted rounded-full text-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Content */}
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            {memory.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('- ') || paragraph.startsWith('• ')) {
                return (
                  <ul key={index} className="list-disc list-inside mb-2">
                    <li>{paragraph.slice(2)}</li>
                  </ul>
                );
              }
              if (/^\d+\./.test(paragraph)) {
                const text = paragraph.replace(/^\d+\.\s*/, '');
                return (
                  <ol key={index} className="list-decimal list-inside mb-2">
                    <li>{text}</li>
                  </ol>
                );
              }
              if (paragraph.trim() === '') {
                return <br key={index} />;
              }
              return <p key={index} className="mb-4 leading-relaxed">{paragraph}</p>;
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-muted/30 shrink-0">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>ID: {memory.id}</span>
            <kbd className="px-2 py-1 bg-background rounded border">ESC 关闭</kbd>
          </div>
        </div>
      </div>
    </>
  );
}
