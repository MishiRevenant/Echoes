'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Compass, Mountain } from 'lucide-react';
import { trips, getTripBySlug } from '@/data/trips';
import { destinations, getDestinationBySlug } from '@/data/destinations';

const subjects = [
    'General Inquiry',
    'Package / Itinerary',
    'Custom Trip Planning',
    'Group Travel',
    'Press & Media',
    'Other',
];

type FormState = 'idle' | 'loading' | 'success' | 'error';

interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    trip: string;
    destination: string;
    travelDate: string;
    travelers: string;
    message: string;
    website: string; // Anti-spam honeypot (must stay empty)
}

const initialForm: ContactFormData = {
    name: '',
    email: '',
    phone: '',
    subject: subjects[0],
    trip: '',
    destination: '',
    travelDate: '',
    travelers: '2',
    message: '',
    website: '',
};

function ContactFormSection() {
    const searchParams = useSearchParams();
    const tripSlug = searchParams.get('trip');
    const destSlug = searchParams.get('destination');

    const selectedTrip = tripSlug ? getTripBySlug(tripSlug) : undefined;
    const selectedDest = !selectedTrip && destSlug ? getDestinationBySlug(destSlug) : undefined;

    const [form, setForm] = useState<ContactFormData>(initialForm);
    const [status, setStatus] = useState<FormState>('idle');
    const [feedbackMsg, setFeedbackMsg] = useState('');

    useEffect(() => {
        if (selectedTrip) {
            setForm((prev) => ({
                ...prev,
                subject: 'Package / Itinerary',
                trip: selectedTrip.title,
                message:
                    prev.message ||
                    `Hello Echoes of the Andes team,\n\nI would like to inquire about "${selectedTrip.title}" (${selectedTrip.durationDays} Days | $${selectedTrip.priceUsd.toLocaleString('en-US')} USD).\n\nQuestions or special requests:`,
            }));
        } else if (selectedDest) {
            setForm((prev) => ({
                ...prev,
                subject: 'Custom Trip Planning',
                destination: selectedDest.name,
                message:
                    prev.message ||
                    `Hello Echoes of the Andes team,\n\nI would like to plan a custom trip featuring ${selectedDest.name} (${selectedDest.region}).\n\nInterests or special requests:`,
            }));
        }
    }, [selectedTrip, selectedDest]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setFeedbackMsg('');

        try {
            const res = await fetch('/contact.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });

            const data = (await res.json().catch(() => null)) as
                | { success?: boolean; ok?: boolean; message?: string; error?: string }
                | null;

            const isSuccess = res.ok && (data?.success === true || data?.ok === true || !data?.error);

            if (isSuccess) {
                setStatus('success');
                setFeedbackMsg(
                    data?.message ??
                        'Thank you! Your inquiry has been sent. Our travel specialists will reply within 24 hours.'
                );
                setForm(initialForm);
            } else {
                setStatus('error');
                setFeedbackMsg(
                    data?.message ??
                        data?.error ??
                        'Something went wrong. Please verify your details and try again.'
                );
            }
        } catch {
            setStatus('error');
            setFeedbackMsg('Network error. Please check your internet connection and try again.');
        }
    };

    const inputClass =
        'w-full border border-tierra/20 bg-white px-4 py-3 text-sm text-tierra placeholder-tierra/35 focus:outline-none focus:border-arcilla transition-colors duration-300';
    const labelClass = 'block text-[9px] tracking-[0.2em] uppercase text-tierra/65 mb-2';

    return (
        <div className="lg:col-span-2">
            {/* Preselection context badge */}
            {selectedTrip && (
                <div className="mb-6 bg-white border-l-4 border-arcilla px-5 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                        <Compass size={18} strokeWidth={1.5} className="text-arcilla shrink-0 mt-0.5" />
                        <div>
                            <p className="text-[10px] tracking-[0.25em] uppercase text-arcilla">Inquiring About</p>
                            <p className="font-display text-lg font-semibold text-tierra leading-snug">
                                {selectedTrip.title} — {selectedTrip.durationDays} Days | $
                                {selectedTrip.priceUsd.toLocaleString('en-US')} USD
                            </p>
                        </div>
                    </div>
                    <Link
                        href={`/packages/${selectedTrip.slug}`}
                        className="text-[10px] tracking-[0.2em] uppercase text-tierra/70 hover:text-arcilla underline underline-offset-4 shrink-0"
                    >
                        View Itinerary
                    </Link>
                </div>
            )}

            {selectedDest && (
                <div className="mb-6 bg-white border-l-4 border-bosque px-5 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                        <Mountain size={18} strokeWidth={1.5} className="text-bosque shrink-0 mt-0.5" />
                        <div>
                            <p className="text-[10px] tracking-[0.25em] uppercase text-bosque">
                                Custom Trip Inquiry
                            </p>
                            <p className="font-display text-lg font-semibold text-tierra leading-snug">
                                {selectedDest.name} — {selectedDest.region}
                            </p>
                        </div>
                    </div>
                    <Link
                        href={`/destinations/${selectedDest.slug}`}
                        className="text-[10px] tracking-[0.2em] uppercase text-tierra/70 hover:text-arcilla underline underline-offset-4 shrink-0"
                    >
                        Explore Destination
                    </Link>
                </div>
            )}

            {status === 'success' ? (
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    className="bg-emerald-50 border border-emerald-200 border-l-4 border-l-emerald-600 p-8 md:p-12 text-center shadow-sm"
                >
                    <CheckCircle2 size={46} strokeWidth={1.3} className="text-emerald-700 mx-auto mb-5" />
                    <h3 className="font-display text-3xl font-semibold text-emerald-950 mb-3">
                        Inquiry Sent Successfully
                    </h3>
                    <p className="text-emerald-900/80 text-sm md:text-base font-light max-w-md mx-auto leading-relaxed">
                        {feedbackMsg}
                    </p>
                    <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="mt-8 border border-emerald-800 text-emerald-900 text-[10px] tracking-[0.25em] uppercase px-7 py-3 hover:bg-emerald-800 hover:text-white transition-all duration-300"
                    >
                        Send Another Inquiry
                    </button>
                </motion.div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot field hidden from human users */}
                    <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                        <label htmlFor="website">Leave this field empty</label>
                        <input
                            id="website"
                            name="website"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            value={form.website}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Name + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label htmlFor="name" className={labelClass}>
                                Full Name *
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Your full name"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className={labelClass}>
                                Email Address *
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={form.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                className={inputClass}
                            />
                        </div>
                    </div>

                    {/* Phone / WhatsApp + Subject row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label htmlFor="phone" className={labelClass}>
                                Phone / WhatsApp (optional)
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={form.phone}
                                onChange={handleChange}
                                placeholder="+1 000 000 0000"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label htmlFor="subject" className={labelClass}>
                                Subject *
                            </label>
                            <select
                                id="subject"
                                name="subject"
                                required
                                value={form.subject}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                {subjects.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Package + Destination row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label htmlFor="trip" className={labelClass}>
                                Package of Interest
                            </label>
                            <select
                                id="trip"
                                name="trip"
                                value={form.trip}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Custom / Not sure yet</option>
                                {trips.map((t) => (
                                    <option key={t.slug} value={t.title}>
                                        {t.title} ({t.durationDays}D — ${t.priceUsd.toLocaleString('en-US')})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="destination" className={labelClass}>
                                Preferred Destination
                            </label>
                            <select
                                id="destination"
                                name="destination"
                                value={form.destination}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Multiple regions / Peru overview</option>
                                {destinations.map((d) => (
                                    <option key={d.slug} value={d.name}>
                                        {d.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Estimated Travel Date + Number of Travelers */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label htmlFor="travelDate" className={labelClass}>
                                Estimated Travel Date
                            </label>
                            <input
                                id="travelDate"
                                name="travelDate"
                                type="date"
                                value={form.travelDate}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label htmlFor="travelers" className={labelClass}>
                                Number of Travelers
                            </label>
                            <input
                                id="travelers"
                                name="travelers"
                                type="number"
                                min={1}
                                max={30}
                                value={form.travelers}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>
                    </div>

                    {/* Message */}
                    <div>
                        <label htmlFor="message" className={labelClass}>
                            Message / Additional Notes *
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={6}
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Tell us about your dream journey — preferred pace, dietary needs, hotel style, or special requests…"
                            className={`${inputClass} resize-none`}
                        />
                    </div>

                    {/* Error banner */}
                    {status === 'error' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            role="alert"
                            className="flex items-center gap-3 text-red-800 bg-red-50 border border-red-200 border-l-4 border-l-red-600 px-4 py-3.5"
                        >
                            <AlertCircle size={16} strokeWidth={1.6} className="flex-shrink-0 text-red-700" />
                            <p className="text-xs leading-snug">{feedbackMsg}</p>
                        </motion.div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="inline-flex items-center gap-3 bg-tierra text-white text-[10px] tracking-[0.28em] uppercase px-10 py-4 hover:bg-arcilla transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {status === 'loading' ? (
                            <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Send size={13} strokeWidth={1.5} />
                        )}
                        <span>{status === 'loading' ? 'Sending inquiry...' : 'Send Inquiry'}</span>
                    </button>

                    <p className="text-[10px] text-tierra/45">* Required fields</p>
                </form>
            )}
        </div>
    );
}

export default function ContactPage() {
    return (
        <main>
            <Header />

            {/* Hero */}
            <section
                className="relative h-[42vh] min-h-[300px] flex items-end overflow-hidden"
                style={{ backgroundColor: '#41452B' }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&w=1400"
                    alt="Contact us"
                    className="absolute inset-0 w-full h-full object-cover opacity-25"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-bosque/40 to-transparent" />
                <div className="relative z-10 max-w-[1200px] mx-auto px-8 pb-16">
                    <p className="text-ocaso text-[10px] tracking-[0.3em] uppercase mb-3">Get in Touch</p>
                    <h1 className="font-display text-4xl md:text-6xl font-semibold text-white tracking-wider">
                        CONTACT US
                    </h1>
                    <div className="mt-4 h-px w-16 bg-ocaso" />
                    <p className="mt-5 text-white/65 max-w-md text-sm leading-relaxed font-light">
                        Every great journey begins with a conversation. Tell us about your dream trip.
                    </p>
                </div>
            </section>

            {/* Contact Layout */}
            <section className="relative py-16 md:py-24 overflow-hidden" style={{ backgroundColor: '#F5EDE0' }}>
                <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
                    }}
                />
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
                        {/* ── Left: Info column ── */}
                        <div className="space-y-10">
                            <div>
                                <h2 className="font-display text-xl font-semibold text-tierra tracking-wider mb-6">
                                    LET&apos;S PLAN YOUR JOURNEY
                                </h2>
                                <p className="text-tierra-light text-sm leading-relaxed font-light">
                                    Our travel specialists are available Monday–Saturday, 9am–7pm (Peru Time, GMT−5). For urgent enquiries, please contact us by phone.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 border border-arcilla/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Mail size={12} strokeWidth={1.5} className="text-arcilla" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] tracking-[0.2em] uppercase text-tierra/50 mb-1">
                                            Email
                                        </p>
                                        <a
                                            href="mailto:hello@echoesoftheandes.com"
                                            className="text-sm text-tierra hover:text-arcilla transition-colors duration-300"
                                        >
                                            hello@echoesoftheandes.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 border border-arcilla/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Phone size={12} strokeWidth={1.5} className="text-arcilla" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] tracking-[0.2em] uppercase text-tierra/50 mb-1">
                                            Phone
                                        </p>
                                        <a
                                            href="tel:+5112345678"
                                            className="text-sm text-tierra hover:text-arcilla transition-colors duration-300"
                                        >
                                            +51 1 234 5678
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 border border-arcilla/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <MapPin size={12} strokeWidth={1.5} className="text-arcilla" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] tracking-[0.2em] uppercase text-tierra/50 mb-1">
                                            Office
                                        </p>
                                        <p className="text-sm text-tierra">
                                            Miraflores, Lima
                                            <br />
                                            Peru
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="h-px w-full bg-tierra/10" />

                            <div>
                                <p className="text-[9px] tracking-[0.2em] uppercase text-tierra/40 mb-4">
                                    Response Time
                                </p>
                                <p className="text-tierra-light text-sm font-light">
                                    We respond to all enquiries within{' '}
                                    <strong className="text-tierra font-normal">24 hours</strong> on business days.
                                </p>
                            </div>
                        </div>

                        {/* ── Right: Form wrapped in Suspense for Static Export ── */}
                        <Suspense
                            fallback={
                                <div className="lg:col-span-2 bg-white/60 p-10 animate-pulse text-tierra/50 text-xs tracking-[0.2em] uppercase">
                                    Loading inquiry form…
                                </div>
                            }
                        >
                            <ContactFormSection />
                        </Suspense>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
