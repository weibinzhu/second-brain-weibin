'use client';

import { useState, useMemo } from 'react';
import { Brain, Sparkles } from 'lucide-react';
import { Memory, FilterState } from '@/types';
import { mockMemories } from '@/data/memories';
import { SearchDialog } from '@/components/SearchDialog';
import { MemoryCard } from '@/components/MemoryCard';
import { FilterBar } from '@/components/FilterBar';
import { MemoryDetail } from '@/components/MemoryDetail';
import { useKeyboardShortcut } from '@/lib/hooks';
import { formatDateFull } from '@/lib/utils';

function filterMemories(memories: Memory[], filters: FilterState): Memory[] {
  return memories.filter(memory => {
    // Query filter
    if (filters.query) {
      const query = filters.query.toLowerCase();
      const matchesQuery =
        memory.title.toLowerCase().includes(query) ||
        memory.content.toLowerCase().includes(query) ||
        memory.tags.some(tag => tag.toLowerCase().includes(query));
      if (!matchesQuery) return false;
    }

    // Type filter
    if (filters.types.length > 0 && !filters.types.includes(memory.type)) {
      return false;
    }

    // Date filter
    if (filters.dateFrom && memory.date < filters.dateFrom) {
      return false;
    }
    if (filters.dateTo && memory.date > filters.dateTo) {
      return false;
    }

    // Tag filter
    if (filters.tags.length > 0 && !filters.tags.some(tag => memory.tags.includes(tag))) {
      return false;
    }

    return true;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function groupMemoriesByDate(memories: Memory[]): Record<string, Memory[]> {
  const groups: Record<string, Memory[]> = {};
  
  memories.forEach(memory => {
    const date = memory.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(memory);
  });

  return groups;
}

export default function Home() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    types: [],
    tags: []
  });

  const filteredMemories = useMemo(() => 
    filterMemories(mockMemories, filters),
    [filters]
  );

  const groupedMemories = useMemo(() => 
    groupMemoriesByDate(filteredMemories),
    [filteredMemories]
  );

  const availableTags = useMemo(() => {
    const tagSet = new Set<string>();
    mockMemories.forEach(m => m.tags.forEach(t => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, []);

  // Keyboard shortcut: Cmd+K
  useKeyboardShortcut('k', () => setIsSearchOpen(true));

  // Keyboard shortcut: Escape to close detail
  useKeyboardShortcut('Escape', () => {
    if (selectedMemory) setSelectedMemory(null);
    else if (isSearchOpen) setIsSearchOpen(false);
  }, { meta: false, ctrl: false });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Brain className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-lg font-semibold">Second Brain</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="w-4 h-4" />
              <span>{mockMemories.length} 条记忆</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterBar
          filters={filters}
          onFiltersChange={setFilters}
          availableTags={availableTags}
          resultCount={filteredMemories.length}
          totalCount={mockMemories.length}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* Memory List */}
        <div className="mt-8 space-y-8">
          {Object.entries(groupedMemories).map(([date, memories]) => (
            <section key={date} className="space-y-4">
              <h2 className="text-sm font-medium text-muted-foreground sticky top-16 bg-background/80 backdrop-blur-md py-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
                {formatDateFull(date)}
              </h2>
              <div className="grid gap-4">
                {memories.map(memory => (
                  <MemoryCard
                    key={memory.id}
                    memory={memory}
                    onClick={() => setSelectedMemory(memory)}
                    isSelected={selectedMemory?.id === memory.id}
                  />
                ))}
              </div>
            </section>
          ))}

          {filteredMemories.length === 0 && (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Sparkles className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground">暂无记忆</h3>
              <p className="mt-2 text-muted-foreground">
                尝试调整筛选条件或添加新的记忆
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Search Dialog */}
      <SearchDialog
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        memories={mockMemories}
        onSelect={setSelectedMemory}
      />

      {/* Memory Detail Panel */}
      <MemoryDetail
        memory={selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </div>
  );
}
