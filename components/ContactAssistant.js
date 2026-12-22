'use client';

import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';

const whatsappUrl = 'https://wa.me/919718075073?text=' + encodeURIComponent('नमस्ते MANNATTEES, मैं अपने apparel requirement के बारे में बात करना चाहता/चाहती हूँ। / Hello MANNATTEES, I’d like to discuss an apparel requirement.');
const initialMessage = { role: 'assistant', content: 'नमस्ते! मैं MANNATTEES assistant हूँ। School uniforms, corporate wear या bulk apparel के बारे में बताइए — How can I help?' };
const suggestions = ['School uniforms', 'Corporate wear', 'Bulk quotation'];

function WhatsAppMark() {
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3.1A12.7 12.7 0 0 0 5.1 22.3L3.4 29l6.9-1.8A12.8 12.8 0 1 0 16 3.1Zm0 23.2c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.5a10.3 10.3 0 1 1 9 5.1Zm5.7-7.7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.5 8.5 0 0 1-2.5-1.5 9.4 9.4 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.9 1.2 3.3 1.4 3.5a12 12 0 0 0 4.6 4c.6.2 1.1.4 1.5.5.6.2 1.2.2 1.7.1.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.2-.2-.3-.5-.4Z"/></svg>;
}

export default function ContactAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([initialMessage]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const logRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, busy, open]);

  async function sendMessage(text = draft) {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...messages, { role: 'user', content }];
    setMessages(next);
    setDraft('');
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-12).map(({ role, content: message }) => ({ role, content: message })) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'I couldn’t reply just now. Please try WhatsApp.');
      setMessages(current => [...current, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setError(err.message || 'Connection issue. Please try WhatsApp.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="contact-assistant">
    {open && <section className="assistant-panel" aria-label="MANNATTEES AI chat">
      <header className="assistant-head">
        <div className="assistant-avatar"><Sparkles size={17}/></div>
        <div className="assistant-heading"><b>MANNATTEES assistant</b><span>APPAREL ENQUIRIES · AI CHAT</span></div>
        <button className="assistant-close" type="button" aria-label="Close chat" onClick={() => setOpen(false)}><X size={19}/></button>
      </header>
      <div className="assistant-messages" ref={logRef} aria-live="polite" aria-relevant="additions">
        {messages.map((message, index) => <div className={`assistant-message ${message.role}`} key={`${index}-${message.role}`}>
          {message.content}
        </div>)}
        {busy && <div className="assistant-message assistant typing" aria-label="Assistant is typing"><i/><i/><i/></div>}
      </div>
      {messages.length === 1 && <div className="assistant-suggestions">{suggestions.map(item => <button type="button" key={item} disabled={busy} onClick={() => sendMessage(item)}>{item}</button>)}</div>}
      {error && <div className="assistant-error" role="alert">{error} <a href={whatsappUrl} target="_blank" rel="noreferrer">Continue on WhatsApp ↗</a></div>}
      <form className="assistant-compose" onSubmit={event => { event.preventDefault(); sendMessage(); }}>
        <input ref={inputRef} value={draft} onChange={event => setDraft(event.target.value)} placeholder="Type your message…" aria-label="Your message" maxLength={1500} disabled={busy}/>
        <button type="submit" aria-label="Send message" disabled={busy || !draft.trim()}><Send size={17}/></button>
      </form>
      <div className="assistant-note">AI replies may need confirmation. For a quote, speak to our team.</div>
    </section>}
    <div className="contact-floats">
      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with MANNATTEES on WhatsApp"><WhatsAppMark/><span className="float-tooltip">Chat on WhatsApp</span></a>
      <button className={`assistant-launch ${open ? 'is-open' : ''}`} type="button" aria-label={open ? 'Close AI assistant' : 'Open AI assistant'} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? <X size={22}/> : <><MessageCircle size={20}/><span className="assistant-sparkle"><Sparkles size={10}/></span></>}</button>
    </div>
  </div>;
}
