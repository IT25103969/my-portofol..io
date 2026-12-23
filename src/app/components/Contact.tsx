import { useEffect, useRef, useState } from 'react';
import figure from '../../assets/figure.webp';
import { isCalm } from '../motion';
import { Jumpy } from './Jumpy';

const EMAIL = 'theshihaz6@gmail.com';

export function Contact() {
  const [status, setStatus] = useState('');
  const plane = useRef<SVGSVGElement>(null);
  const [copied, setCopied] = useState(false);
  // Filled in by the browser, so a page prerendered last year never shows the wrong one
  const [year, setYear] = useState<number>();
  useEffect(() => setYear(new Date().getFullYear()), []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const subject = `Portfolio enquiry from ${get('name')}`;
    const body = `${get('message')}\n\n— ${get('name')}\n${get('email')}`;
    if (!isCalm()) {
      plane.current?.animate(
        [
          { transform: 'scale(.4)', opacity: 0 },
          { transform: 'translate(-60px,-40px) rotate(-8deg)', opacity: 1, offset: 0.25 },
          { transform: 'translate(60vw,-70vh) rotate(-18deg) scale(.6)', opacity: 1 },
        ],
        { duration: 1700, easing: 'cubic-bezier(.4,0,.7,.6)' },
      );
    }
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Opening your email app with the message filled in. If nothing happens, email ${EMAIL} directly.`);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus(`Your browser blocked copying. The address is ${EMAIL}.`);
    }
  };

  return (
    <footer id="contact" className="contact">
      <h2><Jumpy text="Let's build something" /></h2>
      <div className="desk-scene">
        <img className="peek" src={figure} alt="" width={1100} height={1628} loading="lazy" />
        <form className="postcard" onSubmit={onSubmit}>
          <div className="message">
            <label htmlFor="cf-message">Message</label>
            <textarea id="cf-message" name="message" required rows={7} placeholder="What are you working on?" />
          </div>
          <div className="address">
            <svg className="stamp art" viewBox="0 0 120 140" aria-hidden="true">
              <path d="M6 6h108v128H6z" fill="#fff" strokeDasharray="1 11" strokeWidth="9" /><path d="M16 16h88v108H16z" fill="#8cc4f2" />
              <circle cx="78" cy="48" r="17" fill="#ffc83a" strokeWidth="4" /><path d="M42 122l4-50h8l4 50z" fill="#e9e4d6" strokeWidth="4" />
              <path d="M34 60q-2-16 8-24 4 4 8-8 4 12 8 8 10 8 8 24-16 22-32 0z" fill="#e85a9b" strokeWidth="4" /><path d="M16 110h88v14H16z" fill="#58bfc0" strokeWidth="4" />
            </svg>
            <label htmlFor="cf-name">From</label>
            <input id="cf-name" name="name" required autoComplete="name" placeholder="Your name" />
            <label htmlFor="cf-email">Reply to</label>
            <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
            <button type="submit" className="btn">Write the email</button>
          </div>
          <svg ref={plane} className="plane art" viewBox="0 0 120 90" aria-hidden="true">
            <path d="M4 46L116 4 78 86 54 58z" fill="#fff" /><path d="M116 4L54 58v26l14-14" fill="#cfe6f7" />
          </svg>
        </form>
      </div>
      <p role="status" className="status">{status || 'Opens your email app with everything filled in. I usually reply within a couple of days.'}</p>
      <div className="direct">
        <a className="mail link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button type="button" className="btn quiet" onClick={copy}>
          <span aria-live="polite">{copied ? 'Email address copied' : 'Copy email address'}</span>
        </button>
      </div>
      <div className="foot">
        <p className="self-center">© {year} Shihaz Shaheem, Colombo, Sri Lanka</p>
        <nav aria-label="Elsewhere">
          <a className="link" href="https://github.com/shihaz6" target="_blank" rel="noopener noreferrer">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="link" href="https://www.linkedin.com/in/shihaz-shaheem-024679242/" target="_blank" rel="noopener noreferrer">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="link" href="#top">Back to top</a>
        </nav>
      </div>
    </footer>
  );
}
