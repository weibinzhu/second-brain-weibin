'use client';

import { useState, useMemo } from 'react';
import { Search, Filter, X, Calendar, Tag } from 'lucide-react';
import { MemoryType, FilterState } from '@/types';
import { memoryTypeLabels, memoryTypeColors } from '@/data/memories';
import { cn, formatDate } from '@/lib/utils';

interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  availableTags: string[];
  resultCount: number;
  totalCount: number;
  onOpenSearch: () => void;
}

const allTypes: MemoryType[] = ['conversation', 'note', 'idea', 'bookmark', 'task'];

export function FilterBar({
  filters,
  onFiltersChange,
  availableTags,
  resultCount,
  totalCount,
  onOpenSearch
}: FilterBarProps) {
  const [showFilters, setShowFilters] = useState(false);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.query) count++;
    if (filters.types.length > 0) count++;
    if (filters.dateFrom || filters.dateTo) count++;
    if (filters.tags.length > 0) count++;
    return count;
  }, [filters]);

  const clearFilters = () => {
    onFiltersChange({
      query: '',
      types: [],
      dateFrom: undefined,
      dateTo: undefined,
      tags: []
    });
  };

  const toggleType = (type: MemoryType) => {
    const newTypes = filters.types.includes(type)
      ? filters.types.filter(t => t !== type)
      : [...filters.types, type];
    onFiltersChange({ ...filters, types: newTypes });
  };

  const toggleTag = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag];
    onFiltersChange({ ...filters, tags: newTags });
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSearch}
          className={cn(
            'flex-1 flex items-center gap-3 px-4 py-2.5 rounded-lg border bg-background',
            'hover:border-primary/50 transition-colors text-left'
          )}
        >
          <Search className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">
            {filters.query || '搜索记忆...'}
          </span>
          <kbd className="ml-auto hidden sm:flex items-center gap-1 px-2 py-0.5 text-xs bg-muted rounded">
            <span>⌘</span>
            <span>K</span>
          </kbd>
        </button>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            'flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-colors',
            showFilters || activeFiltersCount > 0
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-background hover:border-primary/50'
          )}
        >
          <Filter className="w-4 h-4" />
          <span className="hidden sm:inline">筛选</span>
          {activeFiltersCount > 0 && (
            <span className="ml-1 px-1.5 py-0.5 text-xs bg-primary-foreground/20 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </button>

        {activeFiltersCount > 0 && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
            清除
          </button>
        )}
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="p-4 rounded-xl border bg-card space-y-4 animate-fade-in">
          {/* Type Filter */}
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              类型
            </label>
            <div className="flex flex-wrap gap-2">
              {allTypes.map(type => (
                <button
                  key={type}
                  onClick={() => toggleType(type)}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-full transition-colors',
                    filters.types.includes(type)
                      ? memoryTypeColors[type]
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  )}
                >
                  {memoryTypeLabels[type]}
                </button>
              ))}
            </div>
          </div>

          {/* Date Filter */}
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              日期范围
            </label>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <input
                  type="date"
                  value={filters.dateFrom || ''}
                  onChange={(e) => onFiltersChange({
                    ...filters,
                    dateFrom: e.target.value || undefined
                  })}
                  className="px-3 py-1.5 text-sm rounded-lg border bg-background outline-none focus:border-primary"
                />
              </div>
              <span className="text-muted-foreground">至</span>
              <input
                type="date"
                value={filters.dateTo || ''}
                onChange={(e) => onFiltersChange({
                  ...filters,
                  dateTo: e.target.value || undefined
                })}
                className="px-3 py-1.5 text-sm rounded-lg border bg-background outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Tag Filter */}
          {availableTags.length > 0 && (
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                标签
              </label>
              <div className="flex flex-wrap gap-2">
                {availableTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={cn(
                      'px-2.5 py-1 text-sm rounded-md transition-colors',
                      filters.tags.includes(tag)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    )}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        显示 {resultCount} 条记忆
        {resultCount !== totalCount && ` / 共 ${totalCount} 条`}
      </div>
    </div>
  );
}
