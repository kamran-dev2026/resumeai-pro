import {
  Sparkles,
  FileText,
  PenTool,
  Zap,
  Target,
  Shield,
  ArrowRight,
  CheckCircle2,
  Camera,
  Globe,
  ChevronDown,
} from 'lucide-react';
import { Page } from '../types';
import { TemplateMiniPreview } from './ResumePreview';
import { sampleResume } from '../utils/sampleData';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-primary-600/20 blur-[128px]" />
          <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-purple-600/15 blur-[128px]" />
          <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-accent-500/10 blur-[128px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-2 lg:gap-10 lg:pb-24 lg:pt-24">
          {/* Copy */}
          <div className="animate-fade-in-up text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-4 py-1.5 text-sm text-primary-300">
              <Sparkles className="h-4 w-4" />
              <span>AI-powered CV maker</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              The CV maker that
              <span className="block bg-gradient-to-r from-primary-400 via-purple-400 to-accent-400 bg-clip-text text-transparent">
                writes your resume for you
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
              Answer a few questions and this resume builder drafts your summary,
              achievement bullets and a matching cover letter — then lets you
              download an ATS-friendly PDF in minutes.
            </p>

            {/* One big CTA */}
            <div className="mt-9 flex flex-col items-center gap-3 lg:items-start">
              <button
                onClick={() => onNavigate('resume')}
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 px-10 py-5 text-xl font-bold text-white shadow-2xl shadow-primary-500/30 transition-all hover:-translate-y-0.5 hover:shadow-primary-500/50 sm:w-auto"
              >
                <FileText className="h-6 w-6" />
                Build my CV free
                <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1.5" />
              </button>

              <p className="flex items-center gap-2 text-sm font-medium text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-accent-500" />
                Free • No sign-up • ATS-friendly PDF
              </p>

              <button
                onClick={() => onNavigate('coverLetter')}
                className="mt-3 flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-6 py-3 text-base font-semibold text-white transition-all hover:border-primary-500/50 hover:bg-slate-800"
              >
                <PenTool className="h-5 w-5" />
                Write a cover letter instead
              </button>
            </div>
          </div>

          {/* Sample filled-in resume */}
          <div className="animate-fade-in-up delay-200 opacity-0">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary-500/20 to-purple-500/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl lg:-rotate-1">
                <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-[11px] text-slate-500">
                    Sample CV — filled in for you
                  </span>
                </div>
                <div className="lg:hidden">
                  <TemplateMiniPreview
                    template="modern"
                    data={sampleResume}
                    height={420}
                  />
                </div>
                <div className="hidden lg:block">
                  <TemplateMiniPreview
                    template="modern"
                    data={sampleResume}
                    height={560}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────── */}
      <section className="border-t border-slate-800 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl font-bold sm:text-4xl">
              One CV maker,{' '}
              <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                everything you need
              </span>
            </h2>
            <p className="mt-3 text-slate-400">
              A free resume builder built for students, fresh graduates and
              experienced professionals — in Pakistan and abroad.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Sparkles className="h-5 w-5" />}
              title="AI-written content"
              description="Click a button and the CV maker writes your professional summary, job descriptions and achievement bullets."
            />
            <FeatureCard
              icon={<Target className="h-5 w-5" />}
              title="ATS-friendly PDF"
              description="Clean layouts that applicant tracking systems can read, exported as a print-ready PDF."
            />
            <FeatureCard
              icon={<Zap className="h-5 w-5" />}
              title="4 real templates"
              description="Modern, Classic, Minimal and Creative — preview each one with real content before you pick."
            />
            <FeatureCard
              icon={<Globe className="h-5 w-5" />}
              title="Pakistani & international"
              description="CGPA, percentage, division, A-Levels, O-Levels or IB points — plus local and global city suggestions."
            />
            <FeatureCard
              icon={<Camera className="h-5 w-5" />}
              title="Photo upload"
              description="Add a profile photo in one click and it appears in every template and in your PDF."
            />
            <FeatureCard
              icon={<Shield className="h-5 w-5" />}
              title="Private by design"
              description="Everything stays in your browser. Nothing you type is uploaded to a server."
            />
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section className="border-t border-slate-800 bg-slate-900/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">How it works</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              Three steps from a blank page to a finished CV
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <StepCard
              number="01"
              title="Fill in the form"
              description="Add your details, work experience and education. A live preview updates as you type — sample data until you replace it."
            />
            <StepCard
              number="02"
              title="Let the AI write"
              description="This resume builder drafts your summary, bullet points and cover letter in the tone you choose."
            />
            <StepCard
              number="03"
              title="Download your PDF"
              description="Pick a template, preview the final document and export an ATS-friendly PDF ready to send."
            />
          </div>
        </div>
      </section>

      {/* ── FAQs ────────────────────────────────────────────── */}
      <section id="faq" className="border-t border-slate-800 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-slate-400">
              Everything you want to know about this CV maker
            </p>
          </div>

          <div className="space-y-3">
            <Faq
              q="Is this CV maker really free?"
              a="Yes. The resume builder, the AI writing tools, all four templates and the PDF export are free. There is no watermark on your CV and no paid tier hiding the good features."
            />
            <Faq
              q="Do I need to create an account?"
              a="No sign-up, no email, no password. You land on the form and start typing — your first draft can be ready in under five minutes."
            />
            <Faq
              q="Will my CV pass applicant tracking systems?"
              a="ATS software parses your CV into plain text, so every template here uses a single clean column, real text instead of images, and standard section headings like Experience and Education. Avoid putting critical details inside graphics or text boxes."
            />
            <Faq
              q="How do I download my CV as a PDF?"
              a="Open the Preview step and press “Print / Save PDF”. In the print dialog choose “Save as PDF” as the destination — you will get a high-quality file ready to attach to an application."
            />
            <Faq
              q="Is my personal data safe?"
              a="Very safe, because it never leaves your device. Everything you enter is stored only in your browser's local storage so a refresh does not lose your work. Clearing your browser data removes it completely — we never see your name, photo or contact details."
            />
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <section className="border-t border-slate-800 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to build your CV?
          </h2>
          <p className="mt-3 text-slate-400">
            Start with the free resume builder — your progress saves as you go.
          </p>
          <button
            onClick={() => onNavigate('resume')}
            className="group mt-8 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 px-10 py-5 text-xl font-bold text-white shadow-2xl shadow-primary-500/30 transition-all hover:-translate-y-0.5"
          >
            Build my CV free
            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1.5" />
          </button>
          <p className="mt-4 text-sm font-medium text-slate-500">
            Free • No sign-up • ATS-friendly PDF
          </p>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-slate-800 bg-slate-950 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold text-white">
              ResumeAI<span className="text-primary-400">.pro</span>
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <button onClick={() => onNavigate('resume')} className="hover:text-white">
              Resume builder
            </button>
            <button onClick={() => onNavigate('coverLetter')} className="hover:text-white">
              Cover letter writer
            </button>
            <a href="#faq" className="hover:text-white">
              FAQs
            </a>
          </nav>

          <p className="max-w-2xl text-xs leading-relaxed text-slate-500">
            <span className="font-semibold text-slate-400">Privacy note:</span>{' '}
            everything you type into this CV maker is stored only in your
            browser's local storage and is never uploaded to a server. Your name,
            photo, contact details and CV content stay on your device — clear your
            browser data at any time to erase them completely.
          </p>

          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} ResumeAI.pro — a free AI CV maker and
            resume builder.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition-all hover:border-primary-500/40 hover:bg-slate-900">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 text-white shadow-lg transition-transform group-hover:scale-110">
        {icon}
      </div>
      <h3 className="mb-1.5 text-base font-semibold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-400">{description}</p>
    </div>
  );
}

function StepCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-center">
      <div className="mb-3 text-4xl font-black text-primary-500/25">{number}</div>
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-400">{description}</p>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 open:border-primary-500/40">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-white transition-colors hover:text-primary-300 sm:text-base">
        {q}
        <ChevronDown className="h-5 w-5 flex-shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
      </summary>
      <p className="border-t border-slate-800 px-5 py-4 text-sm leading-relaxed text-slate-400">
        {a}
      </p>
    </details>
  );
}
