"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CornerDownLeft, Mail, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { buildSearchIndex, searchContent, type SearchItem } from "./search-index";

const SearchContext = createContext<{ openSearch: () => void }>({
  openSearch: () => {},
});

export function useSearch() {
  return useContext(SearchContext);
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const index = useMemo(() => buildSearchIndex(), []);

  const openSearch = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <SearchContext.Provider value={{ openSearch }}>
      {children}
      {open ? <SearchPalette index={index} onClose={close} /> : null}
    </SearchContext.Provider>
  );
}

const QUICK_LINKS: SearchItem[] = [
  { type: "Section", title: "Selected work", keywords: "", href: "/#work" },
  { type: "Section", title: "Expertise", keywords: "", href: "/#expertise" },
  { type: "Section", title: "Contact", keywords: "", href: "/#contact" },
  {
    type: "Action",
    title: "Download CV",
    keywords: "",
    href: "/cv/Luqman-Hadi-Sudiana-CV.pdf",
    external: true,
  },
];

const TYPE_STYLES: Record<SearchItem["type"], string> = {
  Section: "text-accent border-accent/40",
  Expertise: "text-accent border-accent/40",
  Experience: "text-accent border-accent/40",
  Engagement: "text-accent border-accent/40",
  Product: "text-accent border-accent/40",
  Project: "text-accent-2 border-accent-2/40",
  Credential: "text-accent-2 border-accent-2/40",
  Note: "text-accent-2 border-accent-2/40",
  Action: "text-muted border-line-strong",
};

function TypeBadge({ type }: { type: SearchItem["type"] }) {
  return (
    <span
      className={cn(
        "inline-flex w-[76px] shrink-0 items-center justify-center rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider",
        TYPE_STYLES[type],
      )}
    >
      {type}
    </span>
  );
}

function TypeIcon({ item }: { item: SearchItem }) {
  if (item.external) {
    return item.href.startsWith("mailto:") ? (
      <Mail className="size-3.5" />
    ) : (
      <ArrowUpRight className="size-3.5" />
    );
  }
  return <ArrowUpRight className="size-3.5" />;
}

function SearchPalette({
  index,
  onClose,
}: {
  index: SearchItem[];
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return QUICK_LINKS;
    return searchContent(query, index);
  }, [query, index]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const element = listRef.current?.children[active] as HTMLElement | undefined;
    element?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const router = useRouter();

  const go = useCallback(
    (item: SearchItem) => {
      onClose();
      if (item.href.startsWith("mailto:")) {
        window.location.href = item.href;
      } else {
        window.open(item.href, "_blank", "noopener,noreferrer");
      }
    },
    [onClose],
  );

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) =>
        results.length ? (i - 1 + results.length) % results.length : 0,
      );
    }
    if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      const item = results[active];
      if (item.external) {
        go(item);
      } else {
        onClose();
        router.push(item.href);
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search portfolio"
        className="card w-full max-w-xl overflow-hidden !rounded-2xl shadow-2xl"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search className="size-4 shrink-0 text-subtle" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder="Search work, skills, notes, actions…"
            aria-label="Search portfolio content"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `search-option-${active}` : undefined}
            className="w-full bg-transparent text-[15px] text-fg outline-none placeholder:text-subtle"
          />
          <kbd className="hidden rounded-md border border-line bg-soft px-1.5 py-0.5 font-mono text-[10px] text-subtle sm:block">
            ESC
          </kbd>
        </div>

        <ul
          id="search-results"
          ref={listRef}
          role="listbox"
          aria-label="Search results"
          className="max-h-[46vh] overflow-y-auto p-2"
        >
          {results.length === 0 ? (
            <li className="px-3 py-10 text-center text-sm text-subtle">
              Nothing found for “{query}”. Try “product”, “AI”, or “CV”.
            </li>
          ) : (
            <>
              {!query.trim() ? (
                <li className="px-3 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                  Quick links
                </li>
              ) : null}
              {results.map((item, i) =>
                item.external ? (
                  <li key={`${item.href}-${item.title}`} role="option" id={`search-option-${i}`} aria-selected={i === active}>
                    <a
                      href={item.href}
                      target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      onClick={onClose}
                      onMouseEnter={() => setActive(i)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm"
                      aria-current={i === active}
                    >
                      <ResultRow item={item} />
                    </a>
                  </li>
                ) : (
                  <li key={`${item.href}-${item.title}`} role="option" id={`search-option-${i}`} aria-selected={i === active}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      onMouseEnter={() => setActive(i)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm"
                      aria-current={i === active}
                    >
                      <ResultRow item={item} />
                    </Link>
                  </li>
                ),
              )}
            </>
          )}
        </ul>

        <div className="flex items-center gap-4 border-t border-line bg-soft/50 px-4 py-2.5 font-mono text-[11px] text-subtle">
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-line bg-elev px-1">↑↓</kbd> move
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-line bg-elev px-1">
              <CornerDownLeft className="inline size-3" />
            </kbd>{" "}
            open
          </span>
          <span className="ml-auto">{results.length} result{results.length === 1 ? "" : "s"}</span>
        </div>
      </div>
    </div>
  );
}

function ResultRow({ item }: { item: SearchItem }) {
  return (
    <>
      <TypeBadge type={item.type} />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-fg">{item.title}</span>
        {item.subtitle ? (
          <span className="block truncate text-xs text-subtle">{item.subtitle}</span>
        ) : null}
      </span>
      <span className="shrink-0 text-subtle">
        <TypeIcon item={item} />
      </span>
    </>
  );
}
