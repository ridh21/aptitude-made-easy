"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { getAllFormulas } from "@/data/formulas";
import MathFormula from "./Math";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const allFormulas = getAllFormulas();

  const filtered = query.trim()
    ? allFormulas.filter((item) => {
        const q = query.toLowerCase();
        return (
          item.formula.title.toLowerCase().includes(q) ||
          item.sectionTitle.toLowerCase().includes(q) ||
          item.subsectionTitle.toLowerCase().includes(q) ||
          (item.formula.notes && item.formula.notes.toLowerCase().includes(q)) ||
          item.formula.latex.toLowerCase().includes(q)
        );
      })
    : allFormulas;

  const scrollToItem = useCallback((index: number) => {
    const list = listRef.current;
    if (!list) return;
    const item = list.children[index] as HTMLElement;
    if (item) {
      item.scrollIntoView({ block: "nearest" });
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleNavigate = useCallback(
    (id: string) => {
      onClose();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList.add("ring-2", "ring-blue-500");
          setTimeout(() => el.classList.remove("ring-2", "ring-blue-500"), 2000);
        }
      }, 100);
    },
    [onClose]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = Math.min(selectedIndex + 1, filtered.length - 1);
        setSelectedIndex(next);
        scrollToItem(next);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = Math.max(selectedIndex - 1, 0);
        setSelectedIndex(prev);
        scrollToItem(prev);
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        handleNavigate(filtered[selectedIndex].formula.id);
      } else if (e.key === "Escape") {
        onClose();
      }
    },
    [selectedIndex, filtered, handleNavigate, onClose, scrollToItem]
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl mx-4 bg-white dark:bg-zinc-900 rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-700 overflow-hidden">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-200 dark:border-zinc-700">
          <svg
            className="w-5 h-5 text-zinc-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search formulas..."
            className="flex-1 bg-transparent text-base outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-xs text-zinc-400 bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-600">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div
          ref={listRef}
          className="max-h-[50vh] overflow-y-auto py-2"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-zinc-400">
              No formulas found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.slice(0, 50).map((item, i) => (
              <button
                key={item.formula.id}
                className={`w-full text-left px-4 py-3 flex flex-col gap-1 transition-colors cursor-pointer ${
                  i === selectedIndex
                    ? "bg-blue-50 dark:bg-blue-900/30"
                    : "hover:bg-zinc-50 dark:hover:bg-zinc-800"
                }`}
                onClick={() => handleNavigate(item.formula.id)}
                onMouseEnter={() => setSelectedIndex(i)}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {item.formula.title}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <span>{item.sectionTitle}</span>
                  <span>›</span>
                  <span>{item.subsectionTitle}</span>
                </div>
                <div className="text-sm overflow-hidden mt-1">
                  <MathFormula tex={item.formula.latex} display={false} />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 px-4 py-2 border-t border-zinc-200 dark:border-zinc-700 text-xs text-zinc-400">
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-600">↑</kbd>
            <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-600">↓</kbd>
            Navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-600">↵</kbd>
            Select
          </span>
        </div>
      </div>
    </div>
  );
}
