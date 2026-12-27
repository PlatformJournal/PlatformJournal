'use client';

import { FormEvent, useState } from 'react';

export function Newsletter() {
  const [message, setMessage] = useState('No account needed. Open a tool and get it done.');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('Head to meridianparagon.com to start using the tools.');
  }
  return <section className="newsletter" id="newsletter"><div className="eyebrow">Free tools, no sign-up</div><h2>380+ free tools.<br/>Right in your browser.</h2><p>Every article ends with hands-on tools from MeridianParagon — PDF, image, video, developer and calculator tools that run privately in your browser.</p><form className="email-form" onSubmit={submit}><input type="email" placeholder="Your email address" required aria-label="Your email address"/><button type="submit">I’m in ↗</button></form><div className="newsletter-msg" aria-live="polite">{message}</div></section>;
}
