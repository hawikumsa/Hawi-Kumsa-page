import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';

interface Lead {
  id: string;
  name: string;
  organisation: string;
  email: string;
  phone: string;
  sector: string;
  improvementArea: string;
  message: string;
  tierInterest: string;
  submittedAt: string;
  status: 'new' | 'read';
  source: 'web' | 'test';
}

type StatusFilter = 'all' | 'new' | 'read';

const SESSION_KEY = 'lucid.leads.key';

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function LeadsPage() {
  const [key, setKey] = useState<string>(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('key');
    if (fromUrl) {
      window.history.replaceState(null, '', window.location.pathname);
      sessionStorage.setItem(SESSION_KEY, fromUrl);
      return fromUrl;
    }
    return sessionStorage.getItem(SESSION_KEY) ?? '';
  });
  const [draftKey, setDraftKey] = useState(key);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [hideTests, setHideTests] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const request = useCallback(
    async (init: RequestInit): Promise<Response> =>
      fetch('/api/leads', { ...init, headers: { ...init.headers, 'x-leads-key': key } }),
    [key]
  );

  const load = useCallback(async () => {
    if (!key) return;
    setLoading(true);
    setError(null);
    try {
      const response = await request({ headers: { Accept: 'application/json' } });
      const payload = (await response.json()) as { ok?: boolean; error?: string; leads?: Lead[] };
      if (!response.ok || !payload.ok) {
        setError(payload.error ?? 'Could not load leads.');
        return;
      }
      setLeads(payload.leads ?? []);
    } catch {
      setError('Network error while loading leads.');
    } finally {
      setLoading(false);
    }
  }, [key, request]);

  useEffect(() => {
    void load();
  }, [load]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return leads.filter((lead) => {
      if (hideTests && lead.source === 'test') return false;
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (!needle) return true;
      return [lead.name, lead.organisation, lead.email, lead.phone, lead.sector, lead.message, lead.id]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [leads, query, statusFilter, hideTests]);

  const counts = useMemo(
    () => ({
      total: leads.length,
      fresh: leads.filter((lead) => lead.status === 'new' && lead.source === 'web').length,
      tests: leads.filter((lead) => lead.source === 'test').length,
    }),
    [leads]
  );

  const submitKey = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = draftKey.trim();
    if (!trimmed) return;
    sessionStorage.setItem(SESSION_KEY, trimmed);
    setKey(trimmed);
  };

  const updateStatus = async (lead: Lead, status: Lead['status']) => {
    setLeads((prev) => prev.map((item) => (item.id === lead.id ? { ...item, status } : item)));
    const response = await request({
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: lead.id, submittedAt: lead.submittedAt, status }),
    });
    if (!response.ok) void load();
  };

  const remove = async (lead: Lead) => {
    if (!window.confirm(`Delete ${lead.id} for ${lead.organisation}? This cannot be undone.`)) return;
    const response = await request({
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: lead.id, submittedAt: lead.submittedAt }),
    });
    if (response.ok) {
      setLeads((prev) => prev.filter((item) => item.id !== lead.id));
    } else {
      setError('Could not delete that lead.');
    }
  };

  const downloadCsv = async () => {
    const response = await request({ headers: { Accept: 'text/csv' } });
    if (!response.ok) {
      setError('Could not export leads.');
      return;
    }
    const text = await response.text();
    const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `lucid-elegance-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (!key) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <form
          onSubmit={submitKey}
          className="w-full max-w-sm space-y-5 border border-[#C9A45C]/25 bg-[#111113] p-8"
        >
          <div className="space-y-2">
            <KeyRound className="w-6 h-6 text-[#C9A45C]" />
            <h1 className="font-serif text-2xl text-[#F4F1EA]">Lead inbox</h1>
            <p className="text-sm text-[#8a8578] leading-relaxed">
              Enter the access key to view enquiries.
            </p>
          </div>
          <input
            type="password"
            value={draftKey}
            onChange={(event) => setDraftKey(event.target.value)}
            placeholder="Access key"
            className="w-full bg-[#0B0B0C] border border-[#C9A45C]/25 px-4 py-3 text-sm text-[#F4F1EA] outline-none focus:border-[#C9A45C]/60"
            autoFocus
          />
          <button
            type="submit"
            className="w-full bg-[#C9A45C] text-[#0B0B0C] py-3 text-sm tracking-wide uppercase hover:bg-[#b8934b] transition-colors"
          >
            Unlock
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="pt-12 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C9A45C]/15 pb-6">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A45C]">Private</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#F4F1EA]">Leads</h1>
            <p className="text-sm text-[#8a8578]">
              {counts.total} saved · {counts.fresh} new
              {counts.tests > 0 ? ` · ${counts.tests} tagged test` : ''}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => void load()}
              className="flex items-center gap-2 border border-[#C9A45C]/30 px-4 py-2 text-xs uppercase tracking-wider text-[#F4F1EA] hover:border-[#C9A45C]/70 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={() => void downloadCsv()}
              className="flex items-center gap-2 bg-[#C9A45C] px-4 py-2 text-xs uppercase tracking-wider text-[#0B0B0C] hover:bg-[#b8934b] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              CSV
            </button>
          </div>
        </header>

        {error && (
          <div className="mt-6 flex items-start gap-3 border border-red-400/30 bg-red-400/5 px-4 py-3 text-sm text-red-200">
            <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8a8578]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, business, email, message…"
              className="w-full bg-[#111113] border border-[#C9A45C]/20 pl-10 pr-4 py-2.5 text-sm text-[#F4F1EA] outline-none focus:border-[#C9A45C]/60"
            />
          </div>
          <div className="flex gap-1 border border-[#C9A45C]/20">
            {(['all', 'new', 'read'] as StatusFilter[]).map((option) => (
              <button
                key={option}
                onClick={() => setStatusFilter(option)}
                className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                  statusFilter === option
                    ? 'bg-[#C9A45C] text-[#0B0B0C]'
                    : 'text-[#8a8578] hover:text-[#F4F1EA]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            onClick={() => setHideTests((prev) => !prev)}
            className="flex items-center gap-2 border border-[#C9A45C]/20 px-4 py-2 text-xs uppercase tracking-wider text-[#8a8578] hover:text-[#F4F1EA] transition-colors"
          >
            {hideTests ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            Test leads
          </button>
        </div>

        {!loading && visible.length === 0 ? (
          <div className="mt-16 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 mx-auto text-[#C9A45C]/40" />
            <p className="text-[#8a8578] text-sm">
              {leads.length === 0 ? 'No enquiries saved yet.' : 'No leads match these filters.'}
            </p>
          </div>
        ) : (
          <ul className="mt-6 space-y-3">
            {visible.map((lead) => (
              <motion.li
                key={lead.id}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`border bg-[#111113] transition-colors ${
                  lead.status === 'new' && lead.source === 'web'
                    ? 'border-[#C9A45C]/45'
                    : 'border-[#C9A45C]/15'
                }`}
              >
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-[#C9A45C]">{lead.id}</span>
                        {lead.source === 'test' && (
                          <span className="border border-[#8a8578]/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#8a8578]">
                            test
                          </span>
                        )}
                        {lead.status === 'new' && lead.source === 'web' && (
                          <span className="bg-[#C9A45C] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#0B0B0C]">
                            new
                          </span>
                        )}
                      </div>
                      <h2 className="font-serif text-xl text-[#F4F1EA]">
                        {lead.organisation || lead.name}
                      </h2>
                      <p className="text-sm text-[#8a8578]">
                        {lead.name} · {lead.sector} · {formatDate(lead.submittedAt)}
                      </p>
                      <p className="text-xs text-[#C9A45C]/80 pt-1">
                        Wants: {lead.improvementArea}
                        {lead.tierInterest ? ` · Tier: ${lead.tierInterest}` : ''}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex flex-wrap justify-end gap-3 text-sm">
                        <a
                          href={`mailto:${lead.email}`}
                          className="flex items-center gap-1.5 text-[#F4F1EA] hover:text-[#C9A45C] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          {lead.email}
                        </a>
                        <a
                          href={`tel:${lead.phone.replace(/\s/g, '')}`}
                          className="flex items-center gap-1.5 text-[#F4F1EA] hover:text-[#C9A45C] transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          {lead.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() =>
                            void updateStatus(lead, lead.status === 'new' ? 'read' : 'new')
                          }
                          className="border border-[#C9A45C]/25 px-3 py-1 text-[10px] uppercase tracking-wider text-[#8a8578] hover:text-[#F4F1EA] transition-colors"
                        >
                          Mark {lead.status === 'new' ? 'read' : 'new'}
                        </button>
                        <button
                          onClick={() => void remove(lead)}
                          className="border border-red-400/25 px-3 py-1 text-[10px] uppercase tracking-wider text-red-300/70 hover:text-red-200 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {lead.message && (
                    <div className="mt-4 border-t border-[#C9A45C]/10 pt-4">
                      <button
                        onClick={() => setExpanded(expanded === lead.id ? null : lead.id)}
                        className="text-[10px] uppercase tracking-wider text-[#8a8578] hover:text-[#C9A45C] transition-colors"
                      >
                        {expanded === lead.id ? 'Hide message' : 'Show message'}
                      </button>
                      {expanded === lead.id && (
                        <p className="mt-3 text-sm text-[#d9d4c8] whitespace-pre-wrap leading-relaxed">
                          {lead.message}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        )}

        {loading && visible.length === 0 && (
          <div className="mt-16 flex items-center justify-center gap-2 text-[#8a8578] text-sm">
            <Loader2 className="w-4 h-4 animate-spin" />
            Loading leads…
          </div>
        )}
      </div>
    </div>
  );
}
