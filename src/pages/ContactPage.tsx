import React, { useState } from 'react';
import { Mail, Linkedin, MapPin, CheckCircle2, Send } from 'lucide-react';
import type { SiteConfigData } from '../data/seedData';
import { usePageSeo } from '../lib/seo';

export function ContactPage({ config }: { config: SiteConfigData }) {
  usePageSeo(
    `Contact — ${config.fullName}`,
    'Contacter Line Nguyen par e-mail, LinkedIn ou via le formulaire en ligne.'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (honeypot.trim() !== '') {
      setSubmitted(true);
      return;
    }

    setSending(true);
    try {
      const body = new URLSearchParams({
        'form-name': 'contact',
        name,
        email,
        subject,
        message,
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });

      if (res.ok || window.location.hostname === 'localhost') {
        setSubmitted(true);
      } else {
        setErrorMsg(
          `L’envoi automatique n’a pas abouti. Tu peux m’écrire directement à ${config.email}.`
        );
      }
    } catch {
      setErrorMsg(
        `Erreur réseau. Tu peux m’écrire directement à ${config.email}.`
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#111111] pb-8">
        <span className="rounded-full border-2 border-[#111111] bg-[#FFD426] px-3 py-1 font-mono-tag text-xs font-bold uppercase">
          Restons en contact
        </span>
        <h1 className="font-editorial mt-4 text-4xl font-bold sm:text-5xl">
          Échangeons ensemble
        </h1>
        <p className="mt-2 max-w-2xl text-neutral-700">
          Recrutement, alternance, projet créatif ou collaboration audiovisuelle : écris-moi via le formulaire ou directement par e-mail.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <a
            href={`mailto:${config.email}`}
            className="flex items-center gap-3.5 rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-pop-sm transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF2E3B] text-white">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono-tag text-xs font-bold uppercase text-neutral-500">
                E-mail direct
              </p>
              <p className="text-sm font-bold text-[#111111]">{config.email}</p>
            </div>
          </a>

          <a
            href={config.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3.5 rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-pop-sm transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D4ED8] text-white">
              <Linkedin className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono-tag text-xs font-bold uppercase text-neutral-500">
                LinkedIn
              </p>
              <p className="text-sm font-bold text-[#111111]">
                Profil professionnel
              </p>
            </div>
          </a>

          <div className="flex items-center gap-3.5 rounded-2xl border-2 border-[#111111] bg-[#FCFBF7] p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD426] text-[#111111]">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono-tag text-xs font-bold uppercase text-neutral-500">
                Localisation
              </p>
              <p className="text-sm font-semibold text-[#111111]">
                {config.location}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-3xl border-2 border-[#111111] bg-white p-8 text-center shadow-pop">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#1D4ED8]" />
              <h2 className="font-editorial mt-4 text-2xl font-bold">
                Message bien envoyé !
              </h2>
              <p className="mt-2 text-sm text-neutral-700">
                Merci pour ton message. Je te répondrai dans les meilleurs délais.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setSubject('');
                  setMessage('');
                }}
                className="mt-6 rounded-xl border-2 border-[#111111] bg-[#FFD426] px-4 py-2 text-xs font-bold"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-4 rounded-3xl border-2 border-[#111111] bg-white p-6 shadow-pop sm:p-8"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden" aria-hidden="true">
                <label>
                  Ne pas remplir :{' '}
                  <input
                    name="bot-field"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase">
                    Nom / Structure *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-xl border-2 border-[#111111] px-3.5 py-2.5 text-sm focus:border-[#FF2E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase">
                    Adresse e-mail *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border-2 border-[#111111] px-3.5 py-2.5 text-sm focus:border-[#FF2E3B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-bold uppercase">
                  Objet *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Alternance, projet communication, vidéo, collaboration..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#111111] px-3.5 py-2.5 text-sm focus:border-[#FF2E3B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#111111] p-3.5 text-sm focus:border-[#FF2E3B] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-[#FF2E3B]/10 p-3 text-xs font-semibold text-[#FF2E3B]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#111111] bg-[#FF2E3B] px-6 py-3 text-sm font-bold text-white shadow-pop-sm transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {sending ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
