'use client';

import { FileText, MessageSquare, Lightbulb, Bookmark, CheckSquare, Calendar, Tag } from 'lucide-react';
import { Memory, MemoryType } from '@/types';
import { memoryTypeLabels, memoryTypeColors } from '@/data/memories';
import { cn, formatDate, formatDateFull } from '@/lib/utils';

const typeIcons: Record<MemoryType, typeof FileText> = {
  conversation: MessageSquare,
  note: FileText,
  idea: Lightbulb,
  bookmark: Bookmark,
  task: CheckSquare
};

interface MemoryCardProps {
  memory: Memory;
  onClick?: () => void;
  isSelected?: boolean;
}

export function MemoryCard({ memory, onClick, isSelected }: MemoryCardProps) {
  const Icon = typeIcons[memory.type];

  return (
    <article
      onClick={onClick}
      className={cn(
        'group p-5 rounded-xl border bg-card transition-all cursor-pointer',
        'hover:shadow-md hover:border-primary/20',
        isSelected && 'ring-2 ring-primary border-primary'
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          'p-2.5 rounded-lg shrink-0',
          memoryTypeColors[memory.type]
        )}>
          <Icon className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold text-foreground line-clamp-1">
              {memory.title}
            </h3>
            <span className={cn(
              'shrink-0 px-2.5 py-1 text-xs font-medium rounded-full',
              memoryTypeColors[memory.type]
            )}>
              {memoryTypeLabels[memory.type]}
            </span>
          </div>

          <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {memory.content}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span title={formatDateFull(memory.date)}>
                {formatDate(memory.date)}
              </span>
            </div>

            {memory.source && (
              <span className="text-muted-foreground/70">
                来自: {memory.source}
              </span>
            )}

            {memory.tags.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <Tag className="w-3.5 h-3.5" />
                {memory.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 rounded bg-muted hover:bg-muted/80 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
