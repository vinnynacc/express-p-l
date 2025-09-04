import { Fragment, useState } from "react";
import { Dialog, Transition, Disclosure, Tab } from "@headlessui/react";
import { Bars3Icon, XMarkIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

export default function CaseStudyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300 ring-1 ring-inset ring-emerald-500/30">
                Express P&L Platform
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Case Study: Branch 002
              </h1>
              <p className="mt-4 text-lg text-slate-300">
                How entrepreneurs unlock growth & freedom with Lending Heights Express P&L—
                more volume, higher revenue, fewer headaches.
              </p>
              <div className="mt-8 flex items-center justify-center gap-3">
                <PrimaryCTA href="https://calendly.com/lhloans/meeting">Schedule a Call</PrimaryCTA>
                <GhostCTA href="https://form.jotform.com/242397516032051">Request Branch Pro‑Forma</GhostCTA>
                <GhostCTA href="http://www.whylendingheights.com/">Learn More</GhostCTA>
              </div>
            </div>

            {/* KPI Row */}
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard label="Units Closed" before="59" after="76" change="+28.81%" />
              <StatCard label="Volume" before="$17.7M" after="$24.6M" change="+38.68%" />
              <StatCard label="Revenue" before="$358K" after="$621K" change="+73.33%" />
            </div>
          </div>
        </section>

        {/* Before vs After (Headless UI Tabs) */}
        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <Tab.Group>
            <Tab.List className="flex w-full gap-2 rounded-2xl bg-white/5 p-1 ring-1 ring-white/10">
              <Tab as={Fragment}>
                {({ selected }) => (
                  <button
                    className={`w-full rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      selected
                        ? "bg-emerald-500 text-slate-900 shadow-lg shadow-emerald-500/20"
                        : "text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    Jan–Aug 2024 (Before)
                  </button>
                )}
              </Tab>
              <Tab as={Fragment}>
                {({ selected }) => (
                  <button
                    className={`w-full rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      selected
                        ? "bg-emerald-500 text-slate-900 shadow-lg shadow-emerald-500/20"
                        : "text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    Jan–Aug 2025 (After Joining Lending Heights)
                  </button>
                )}
              </Tab>
            </Tab.List>
            <Tab.Panels className="mt-6 grid items-stretch gap-6 md:grid-cols-2">
              <Tab.Panel className="md:col-span-2">
                <Panel title="Jan–Aug 2024 (Before)">
                  <SimpleRow label="Units Funded" value="59" />
                  <SimpleRow label="Volume Funded" value="$17.7MM" />
                  <SimpleRow label="Total Revenue" value="$358K" />
                </Panel>
              </Tab.Panel>
              <Tab.Panel className="md:col-span-2">
                <Panel title="Jan–Aug 2025 (After Joining Lending Heights)">
                  <SimpleRow label="Units Funded" value="76" subtext="+28.81%" />
                  <SimpleRow label="Volume Funded" value="$24.6MM" subtext="+38.68%" />
                  <SimpleRow label="Total Revenue" value="$621K" subtext="+73.33%" />
                </Panel>
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>
          <p className="mt-6 text-slate-300">
            In just eight months, the branch produced more volume and captured nearly double the revenue—
            all without the burden of running a company and with three fewer employees.
          </p>
        </section>

        {/* Operational Efficiency */}
        <section className="mx-auto max-w-7xl px-6 pb-4 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-bold">Operational Efficiency</h2>
            <p className="mt-2 text-slate-300">
              Streamlined processes under Express P&L drive faster, frictionless closings and happier clients.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Kpi title="Submitted → CTC" value="24.1 days" footnote="Avg calendar days from submission to clear to close." />
              <Kpi title="CTC Prior to Closing" value="8.93 days" footnote="Avg days loans are CTC before the estimated close date." />
              <Kpi title="Docs Out Prior to Closing" value="4.09 days" footnote="Avg days fully balanced closing package goes out before closing." />
            </div>
          </div>
        </section>

        {/* Loan Mix */}
        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <h2 className="text-2xl font-bold">Loan Mix</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Bar label="Conventional" percent={71.4} />
            <Bar label="FHA" percent={14.3} />
            <Bar label="Non‑QM" percent={9.5} />
            <Bar label="VA" percent={4.8} />
          </div>
        </section>

        {/* FAQs (Headless UI Disclosure) */}
        <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-2xl font-bold">Why Entrepreneurs Choose Express P&L</h2>
              <ul className="mt-4 space-y-3 text-slate-200">
                <li>• <strong>Time Freedom</strong> – Escape admin overload; reclaim your calendar.</li>
                <li>• <strong>Revenue Growth</strong> – Transparent margins + superior pricing = more profit.</li>
                <li>• <strong>Stress Relief</strong> – Goodbye compliance, payroll, and HR chaos.</li>
                <li>• <strong>Dedicated Teams</strong> – Processing, Disclosure, Closing, LOA support—done for you.</li>
                <li>• <strong>Scalability</strong> – National reach without sacrificing your local brand.</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <PrimaryCTA href="https://calendly.com/lhloans/meeting">Talk to Us</PrimaryCTA>
                <GhostCTA href="https://form.jotform.com/242397516032051">Get a Pro‑Forma</GhostCTA>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-2">
              <Disclosure>
                {({ open }) => (
                  <div className="rounded-xl p-4">
                    <Disclosure.Button className="flex w-full items-center justify-between rounded-lg bg-emerald-500/10 px-4 py-3 text-left text-sm font-semibold text-emerald-200 ring-1 ring-emerald-500/30 transition hover:bg-emerald-500/15">
                      <span>What is Express P&L?</span>
                      <ChevronUpIcon className={`${open ? "rotate-180" : ""} h-5 w-5 text-emerald-300`} />
                    </Disclosure.Button>
                    <Disclosure.Panel className="mt-3 text-sm text-slate-300">
                      A branch-operator model that lets entrepreneurs keep ownership-level profitability while offloading ops, HR, compliance, and tech to Lending Heights.
                    </Disclosure.Panel>
                  </div>
                )}
              </Disclosure>
              <div className="mx-2 border-t border-white/10" />
              <Disclosure>
                {({ open }) => (
                  <div className="rounded-xl p-4">
                    <Disclosure.Button className="flex w-full items-center justify-between rounded-lg bg-emerald-500/10 px-4 py-3 text-left text-sm font-semibold text-emerald-200 ring-1 ring-emerald-500/30 transition hover:bg-emerald-500/15">
                      <span>How fast can I transition?</span>
                      <ChevronUpIcon className={`${open ? "rotate-180" : ""} h-5 w-5 text-emerald-300`} />
                    </Disclosure.Button>
                    <Disclosure.Panel className="mt-3 text-sm text-slate-300">
                      Typical branches go live in weeks, not months. You bring production; we handle onboarding, vendor setups, and pipeline continuity.
                    </Disclosure.Panel>
                  </div>
                )}
              </Disclosure>
              <div className="mx-2 border-t border-white/10" />
              <Disclosure>
                {({ open }) => (
                  <div className="rounded-xl p-4">
                    <Disclosure.Button className="flex w-full items-center justify-between rounded-lg bg-emerald-500/10 px-4 py-3 text-left text-sm font-semibold text-emerald-200 ring-1 ring-emerald-500/30 transition hover:bg-emerald-500/15">
                      <span>What support do I get?</span>
                      <ChevronUpIcon className={`${open ? "rotate-180" : ""} h-5 w-5 text-emerald-300`} />
                    </Disclosure.Button>
                    <Disclosure.Panel className="mt-3 text-sm text-slate-300">
                      Dedicated Disclosure, LOA/Appraisal Desk, Processing, and Closing teams—plus pricing tech and transparent investor access.
                    </Disclosure.Panel>
                  </div>
                )}
              </Disclosure>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-400 md:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Lending Heights Mortgage. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="http://www.whylendingheights.com/" className="hover:text-white">WhyLendingHeights.com</a>
            <span className="text-slate-600">|</span>
            <a href="https://calendly.com/lhloans/meeting" className="hover:text-white">Schedule</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = [
    { name: "Overview", href: "#" },
    { name: "Results", href: "#" },
    { name: "Efficiency", href: "#" },
    { name: "FAQs", href: "#" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="text-base font-bold tracking-wide text-white">Lending Heights</a>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <a key={item.name} href={item.href} className="text-sm text-slate-300 hover:text-white">
              {item.name}
            </a>
          ))}
          <PrimaryCTA href="https://calendly.com/lhloans/meeting">Schedule</PrimaryCTA>
        </nav>
        <button
          className="inline-flex items-center justify-center rounded-xl p-2 ring-1 ring-white/10 md:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Bars3Icon className="h-6 w-6 text-white" />
        </button>
      </div>

      <Transition show={mobileOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 md:hidden" onClose={setMobileOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" />
          </Transition.Child>

          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-start justify-end p-4">
              <Transition.Child
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="translate-x-full opacity-0"
                enterTo="translate-x-0 opacity-100"
                leave="transition ease-in duration-150"
                leaveFrom="translate-x-0 opacity-100"
                leaveTo="translate-x-full opacity-0"
              >
                <Dialog.Panel className="w-full max-w-sm rounded-2xl border border-white/10 bg-slate-900/95 p-6 shadow-xl">
                  <div className="flex items-center justify-between">
                    <Dialog.Title className="text-base font-semibold">Menu</Dialog.Title>
                    <button onClick={() => setMobileOpen(false)} className="rounded-xl p-2 ring-1 ring-white/10">
                      <XMarkIcon className="h-6 w-6" />
                    </button>
                  </div>
                  <div className="mt-6 grid gap-3">
                    {nav.map((item) => (
                      <a key={item.name} href={item.href} className="rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/10">
                        {item.name}
                      </a>
                    ))}
                    <PrimaryCTA href="https://calendly.com/lhloans/meeting">Schedule</PrimaryCTA>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </header>
  );
}

function PrimaryCTA({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
    >
      {children}
    </a>
  );
}

function GhostCTA({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15"
    >
      {children}
    </a>
  );
}

function StatCard({ label, before, after, change }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <p className="text-sm text-slate-300">{label}</p>
      <div className="mt-3 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">Before</p>
          <p className="text-xl font-semibold">{before}</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wide text-slate-400">After</p>
          <p className="text-2xl font-extrabold">{after}</p>
          <p className="mt-1 text-sm font-medium text-emerald-400">{change}</p>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}

function SimpleRow({ label, value, subtext }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-slate-300">{label}</span>
      <div className="text-right">
        <span className="text-xl font-bold">{value}</span>
        {subtext ? <p className="text-sm text-emerald-400">{subtext}</p> : null}
      </div>
    </div>
  );
}

function Kpi({ title, value, footnote }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/60 p-5">
      <p className="text-sm text-slate-300">{title}</p>
      <p className="mt-2 text-2xl font-extrabold text-white">{value}</p>
      <p className="mt-2 text-xs text-slate-400">{footnote}</p>
    </div>
  );
}

function Bar({ label, percent }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between">
        <p className="font-semibold">{label}</p>
        <p className="text-sm text-slate-300">{percent}%</p>
      </div>
      <div className="mt-3 h-2 w-full rounded-full bg-slate-800">
        <div
          className="h-2 rounded-full bg-emerald-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
