'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X, FileText, MessageSquare, Lightbulb, Bookmark, CheckSquare } from 'lucide-react';
import { Memory, MemoryType } from '@/types';
import { memoryTypeLabels } from '@/data/memories';
import { cn, formatDate } from '@/lib/utils';

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  memories: Memory[];
  onSelect: (memory: Memory) => void;
}

const typeIcons: Record<MemoryType, typeof FileText> = {
  conversation: MessageSquare,
  note: FileText,
  idea: Lightbulb,
  bookmark: Bookmark,
  task: CheckSquare
};

export function SearchDialog({ isOpen, onClose, memories, onSelect }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredMemories = memories.filter(memory =>
    query === '' ||
    memory.title.toLowerCase().includes(query.toLowerCase()) ||
    memory.content.toLowerCase().includes(query.toLowerCase()) ||
    memory.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 10);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => 
            Math.min(prev + 1, filteredMemories.length - 1)
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredMemories[selectedIndex]) {
            onSelect(filteredMemories[selectedIndex]);
            onClose();
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredMemories, selectedIndex, onClose, onSelect]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl mx-4 bg-card rounded-xl shadow-2xl border overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="搜索记忆、笔记、对话..."
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
          />
          <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs bg-muted rounded text-muted-foreground">
            <span>ESC</span>
          </kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {filteredMemories.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              <p>未找到相关内容</p>
            </div>
          ) : (
            <div className="py-2">
              {filteredMemories.map((memory, index) => {
                const Icon = typeIcons[memory.type];
                const isSelected = index === selectedIndex;

                return (
                  <button
                    key={memory.id}
                    onClick={() => {
                      onSelect(memory);
                      onClose();
                    }}
                    className={cn(
                      'w-full px-4 py-3 flex items-start gap-3 text-left transition-colors',
                      isSelected ? 'bg-accent' : 'hover:bg-accent/50'
                    )}
                  >
                    <div className="mt-0.5 p-1.5 rounded bg-muted">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium truncate">
                          {memory.title}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground shrink-0">
                          {memoryTypeLabels[memory.type]}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                        {memory.content}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{formatDate(memory.date)}</span>
                        {memory.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-xs">#{tag}</span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-4 py-2 border-t bg-muted/50 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-background rounded border">↑↓</kbd>
            导航
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-background rounded border">↵</kbd>
            选择
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-background rounded border">esc</kbd>
            关闭
          </span>
        </div>
      </div>
    </div>
  );
}
