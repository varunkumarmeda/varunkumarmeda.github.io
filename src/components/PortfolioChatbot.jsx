import React, { useEffect, useRef, useState } from 'react';
import { Bot, MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { CHAT_API_URL, PROFILE } from '../data/portfolioData';
import { getLocalResumeReply } from '../utils/localResumeResponder';

const QUICK_PROMPTS = [
  'Summarize his Snowflake & dbt work',
  'Which certifications does he hold?',
  'Tell me about his GitHub projects',
  'How can I contact Varun?',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm Varun's portfolio assistant. Ask me about his Snowflake & dbt experience, AWS/Snowflake certifications, open-source projects, or how to get in touch.",
};

function renderFormattedText(text) {
  const urlOrEmailRegex = /(https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  return text.split('\n').map((line, lineIdx) => (
    <React.Fragment key={lineIdx}>
      {line.split(urlOrEmailRegex).map((part, partIdx) => {
        if (/^https?:\/\//.test(part)) {
          return (
            <a
              key={partIdx}
              href={part}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-sky-500/60 underline-offset-2 hover:text-sky-600 dark:hover:text-sky-300"
            >
              {part}
            </a>
          );
        }
        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
          return (
            <a
              key={partIdx}
              href={`mailto:${part}`}
              className="underline decoration-sky-500/60 underline-offset-2 hover:text-sky-600 dark:hover:text-sky-300"
            >
              {part}
            </a>
          );
        }
        return <React.Fragment key={partIdx}>{part}</React.Fragment>;
      })}
      {lineIdx < text.split('\n').length - 1 && <br />}
    </React.Fragment>
  ));
}

function getSessionId() {
  try {
    const existing = sessionStorage.getItem('portfolio_chat_session');
    if (existing) return existing;
    const created =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `s-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem('portfolio_chat_session', created);
    return created;
  } catch {
    return null;
  }
}

export default function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const hasLiveWorker = Boolean(CHAT_API_URL && CHAT_API_URL.trim());

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendMessage = async (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    if (!hasLiveWorker) {
      setTimeout(() => {
        const reply = getLocalResumeReply(trimmed);
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: 'assistant', text: reply },
        ]);
        setLoading(false);
      }, 220);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch(CHAT_API_URL.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          sessionId: getSessionId(),
        }),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Assistant is temporarily unavailable.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply || 'Sorry, I could not generate a response.',
        },
      ]);
    } catch (err) {
      const fallback = getLocalResumeReply(trimmed);
      const reason =
        err?.name === 'AbortError'
          ? 'Live AI timed out.'
          : err?.message || 'Live AI unavailable.';
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: `${fallback}\n\n(Note: ${reason} Showing grounded resume summary.)`,
        },
      ]);
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    if (loading) return;
    setMessages([INITIAL_MESSAGE]);
    setInput('');
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label={`Chat with ${PROFILE.name}'s AI Assistant`}
          className="mb-3 flex h-[30rem] max-h-[calc(100vh-6rem)] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/50 sm:w-96"
        >
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Ask AI about Varun
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{hasLiveWorker ? 'Gemini · Live Resume AI' : 'Resume Assistant'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'rounded-bl-sm border border-slate-200/80 bg-slate-100/90 text-slate-800 dark:border-slate-800 dark:bg-slate-800/90 dark:text-slate-100'
                  }`}
                >
                  {renderFormattedText(msg.text)}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200/80 bg-slate-100 px-3.5 py-2.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-sky-500" />
                  <span>Thinking…</span>
                </div>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="pt-1">
                <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Suggested questions
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[11px] font-medium text-slate-700 transition-colors hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder="Ask about skills, dbt, AWS, projects..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 sm:text-[13px]"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1.5 text-center text-[10px] text-slate-400 dark:text-slate-500">
              Questions &amp; metadata may be logged to improve answers.
            </p>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
        className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-slate-900/20 transition-all hover:scale-[1.02] hover:bg-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:shadow-black/40 dark:hover:bg-sky-400 sm:text-sm"
      >
        {open ? (
          <>
            <X className="h-4 w-4" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4" />
            <span>Ask AI</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400 dark:bg-slate-950" />
          </>
        )}
      </button>
    </div>
  );
}
