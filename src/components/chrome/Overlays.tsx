'use client';

import { useEffect, useState } from 'react';
import { openOverlay, OVERLAY_EVENT, type OverlayId } from '@/lib/prefs';
import Modal from './Modal';

const P = ({ children }: { children: React.ReactNode }) => <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{children}</p>;
const H = ({ children }: { children: React.ReactNode }) => <h3 className="mt-5 text-sm font-bold text-[var(--fg)]">{children}</h3>;

export default function Overlays() {
  const [id, setId] = useState<OverlayId | null>(null);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<OverlayId>).detail;
      if (d === 'privacy' || d === 'terms') setId(d);
    };
    window.addEventListener(OVERLAY_EVENT, on);
    return () => window.removeEventListener(OVERLAY_EVENT, on);
  }, []);
  const close = () => setId(null);

  return (
    <>
      <Modal open={id === 'privacy'} title="Privacy Policy" onClose={close} wide>
        <H>What we store</H>
        <P>Your session, credits, notes and settings live in your browser (localStorage). This demo does not send them to a server we operate.</P>
        <H>Research results</H>
        <P>This is a demo prototype with simulated research sessions and mock citations. Don&rsquo;t enter sensitive personal data.</P>
        <H>Cookies &amp; preferences</H>
        <P>Necessary storage keeps the app working. With your consent we also remember theme and accessibility settings. We use no analytics or advertising trackers.</P>
        <H>Your choices</H>
        <P>Change your choice any time from <button type="button" className="font-semibold text-[var(--fg)] underline" onClick={() => { close(); openOverlay('cookies'); }}>Cookie Preferences</button>, or clear site data in your browser.</P>
        <p className="mt-5 rounded-2xl bg-[var(--card-2)] p-3 text-xs text-[var(--muted)]">Plain-language demo policy, not legal advice.</p>
      </Modal>
      <Modal open={id === 'terms'} title="Terms & Conditions" onClose={close} wide>
        <P>SCAR AI is provided as is, as a demo prototype. Citations and findings are simulated and must not be relied on.</P>
        <P>Don&rsquo;t use it to store sensitive data. Features may change or be removed without notice.</P>
        <p className="mt-5 rounded-2xl bg-[var(--card-2)] p-3 text-xs text-[var(--muted)]">Placeholder terms. Replace with reviewed terms before public launch.</p>
      </Modal>
    </>
  );
}
