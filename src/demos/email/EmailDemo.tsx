import { useEffect, useId, useRef, useState } from 'react';
import { DemoShell } from '../../components/DemoShell';
import { LAST_BACKUP, messages, senders } from './data';
import { ALL_SENDERS, formatUtc, searchMessages } from './logic';

export default function EmailDemo() {
  const [query, setQuery] = useState('');
  const [sender, setSender] = useState(ALL_SENDERS);
  const [openId, setOpenId] = useState<string | null>(null);
  const qId = useId();
  const sId = useId();
  const readerRef = useRef<HTMLElement>(null);

  const results = searchMessages(messages, query, sender);
  const open = results.find((m) => m.id === openId) ?? null;

  useEffect(() => {
    if (openId && open) readerRef.current?.focus({ preventScroll: false });
  }, [openId, open]);

  return (
    <DemoShell
      slug="email-archive"
      title="Outlook Email Archive"
      badges={<span className="badge badge-sim">Interface demo</span>}
      notice="This page demonstrates an archive interface using seven fictional messages. It never asks for mailbox access, and no real email is read, uploaded or stored."
      problem="Decisions and supplier clarifications often live in email threads. When people change roles, that knowledge is hard to find again."
      action="Search by subject or keyword, filter by sender, and open a matching message to read it. Try the keyword “hem”, or a term that matches nothing."
      result="A filtered list of matching messages with the full text of the one you open, plus a clear empty state when nothing matches."
    >
      <div className="panel">
        <p className="backup" data-testid="last-backup">
          <strong>Last backup:</strong> <time dateTime={LAST_BACKUP}>{formatUtc(LAST_BACKUP, true)}</time> (sample
          value)
        </p>
        <form
          className="email-filters"
          role="search"
          aria-label="Search the sample archive"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="field">
            <label htmlFor={qId}>Search subject or keyword</label>
            <input
              id={qId}
              type="search"
              value={query}
              placeholder="e.g. hem, supplier, drawing"
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className="field">
            <label htmlFor={sId}>Sender</label>
            <select id={sId} value={sender} onChange={(e) => setSender(e.target.value)}>
              <option value={ALL_SENDERS}>All senders</option>
              {senders.map((s) => (
                <option key={s.address} value={s.address}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </form>
      </div>

      <div className="email-grid">
        <section className="panel" aria-labelledby="list-h">
          <h3 id="list-h">Messages</h3>
          <p role="status" className="muted" data-testid="result-count">
            {results.length === 0
              ? 'No messages match.'
              : `${results.length} of ${messages.length} messages shown`}
          </p>
          {results.length === 0 ? (
            <div className="empty" data-testid="empty-state">
              <p>
                <strong>No matching messages</strong>
              </p>
              <p>
                Nothing in this sample archive matches
                {query.trim() ? ` “${query.trim()}”` : ' these filters'}
                {sender !== ALL_SENDERS ? ' for the selected sender' : ''}. Try a different keyword or choose All
                senders.
              </p>
              <button
                type="button"
                className="btn btn-small"
                onClick={() => {
                  setQuery('');
                  setSender(ALL_SENDERS);
                }}
              >
                Clear search and filter
              </button>
            </div>
          ) : (
            <ul className="msg-list">
              {results.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    className={m.id === openId ? 'msg msg-on' : 'msg'}
                    aria-pressed={m.id === openId}
                    onClick={() => setOpenId(m.id)}
                  >
                    <span className="msg-subject">{m.subject}</span>
                    <span className="msg-meta">
                      {m.from} · {formatUtc(m.date)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel reader" aria-labelledby="reader-h" tabIndex={-1} ref={readerRef}>
          <h3 id="reader-h">Message</h3>
          {open ? (
            <article>
              <h4>{open.subject}</h4>
              <dl className="msg-head">
                <div>
                  <dt>From</dt>
                  <dd>
                    {open.from} &lt;{open.fromAddress}&gt;
                  </dd>
                </div>
                <div>
                  <dt>To</dt>
                  <dd>{open.to}</dd>
                </div>
                <div>
                  <dt>Date</dt>
                  <dd>{formatUtc(open.date, true)}</dd>
                </div>
              </dl>
              {open.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </article>
          ) : (
            <p className="muted">
              {openId ? 'The selected message is hidden by the current filters.' : 'Select a message to read it.'}
            </p>
          )}
        </section>
      </div>
      <p className="muted small">
        All names, addresses (reserved <code>.invalid</code> domain) and message text are fictional.
      </p>
    </DemoShell>
  );
}
