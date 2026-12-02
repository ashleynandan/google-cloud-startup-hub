import React from 'react';
import {
  Dumbbell,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  Store,
  ShieldCheck,
  DollarSign,
  CalendarClock,
  ArrowUpRight,
  AlertCircle,
  Star,
  Rocket,
  Sparkles,
  Linkedin,
  Calendar
} from 'lucide-react';
import {
  CONNECT_LINKS,
  GOVERNANCE_RESOURCES,
  GEMINI_4_COMPARISON,
  ENGINEERING_TEAM_LINEUP
} from '../data';
import { EngineeringTeamPersona } from '../types';

import avatarFlash38 from '../assets/avatars/flash-38.png';
import avatarHydrogen from '../assets/avatars/hydrogen.png';
import avatarArgon from '../assets/avatars/argon.png';
import avatarNeon from '../assets/avatars/neon.png';
import avatarCarbon from '../assets/avatars/carbon.png';

const AVATAR_MAP: Record<EngineeringTeamPersona['avatarKey'], string> = {
  'flash-38': avatarFlash38,
  hydrogen: avatarHydrogen,
  argon: avatarArgon,
  neon: avatarNeon,
  carbon: avatarCarbon
};

export const SectionGcpUpdates: React.FC = () => {
  const getGovernanceIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-emerald-600" />;
      case 'DollarSign':
        return <DollarSign className="w-6 h-6 text-sky-600" />;
      case 'CalendarClock':
        return <CalendarClock className="w-6 h-6 text-rose-600" />;
      default:
        return <AlertCircle className="w-6 h-6 text-sky-600" />;
    }
  };

  const renderQualityStars = (rating: number) => (
    <div className="flex items-center gap-1" aria-label={`Quality ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= rating
              ? 'text-blue-600 fill-blue-100/70 stroke-[2]'
              : 'text-slate-300/60 stroke-[1.6]'
          }`}
        />
      ))}
    </div>
  );

  const renderSpeedRockets = (rating: number) => (
    <div className="flex items-center gap-1" aria-label={`Speed ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const isFull = i <= Math.floor(rating);
        const isHalf = !isFull && i - 0.5 === rating;
        return (
          <Rocket
            key={i}
            className={`w-4 h-4 ${
              isFull
                ? 'text-blue-600 fill-sky-100 stroke-[2]'
                : isHalf
                  ? 'text-blue-400/75 fill-sky-50 stroke-[1.8]'
                  : 'text-slate-300/55 stroke-[1.5]'
            }`}
          />
        );
      })}
    </div>
  );

  return (
    <section id="updates" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Section Header Badge */}
      <div className="flex justify-center mb-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-100/90 text-sky-900 border border-sky-200/90 text-xs font-bold tracking-wide uppercase">
          <BookOpen className="w-3.5 h-3.5 text-sky-700" />
          Section 2: Understanding Google Cloud AI Strategy
        </span>
      </div>

      {/* Main Section Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
          Understanding Google Cloud AI Strategy
        </h2>
      </div>

      {/* Gemini 4 Neon Launch & Cost-Per-Task Narrative Card */}
      <div className="glass-card rounded-[32px] p-6 sm:p-9 mb-10 border border-sky-200/90 bg-gradient-to-br from-white via-sky-50/35 to-emerald-50/20 shadow-md">
        <div className="max-w-4xl mx-auto space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
          <p className="text-slate-800 font-medium text-base sm:text-lg leading-relaxed">
            We just launched another new frontier model,{' '}
            <a
              href={CONNECT_LINKS.gemini4NeonBlog}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-blue-700 hover:text-blue-800 underline decoration-blue-300 underline-offset-4 hover:decoration-blue-600 transition-colors"
            >
              <span>Gemini 4 Neon</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
            . That&apos;s four models in under five weeks for Google Cloud.
          </p>

          <p>
            Neon is comparable to Opus 5.5 but costs <strong className="text-slate-900 font-semibold">$15/M output tokens</strong> instead of Opus at $20/M output tokens. The DeepMind team is laser focused on optimizing cost per task. You&apos;ll see below that we offer a wide range of intelligence with significant price flexibility via model settings (i.e., <code className="text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded-md">low</code>, <code className="text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded-md">high</code>, <code className="text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded-md">xhigh</code>). Neon&apos;s cost per task can be as low as <strong className="text-slate-900 font-semibold">$0.86</strong>.
          </p>

          {/* Scannable Key Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
            <div className="rounded-2xl bg-white/90 border border-slate-200/80 px-4 py-3.5 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Release Velocity
              </span>
              <span className="font-heading text-lg font-extrabold text-slate-900 block mt-0.5">
                4 Models in &lt;5 Weeks
              </span>
              <span className="text-xs text-slate-600">
                Argon, Carbon, Hydrogen &amp; Neon
              </span>
            </div>

            <div className="rounded-2xl bg-white/90 border border-blue-200/80 px-4 py-3.5 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 block">
                Neon Output Pricing
              </span>
              <span className="font-heading text-lg font-extrabold text-slate-900 block mt-0.5">
                $15 / 1M Tokens
              </span>
              <span className="text-xs text-slate-600">
                Comparable to Opus 5.5 ($20/M)
              </span>
            </div>

            <div className="rounded-2xl bg-white/90 border border-emerald-200/80 px-4 py-3.5 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">
                Task Economics
              </span>
              <span className="font-heading text-lg font-extrabold text-slate-900 block mt-0.5">
                As low as $0.86 / task
              </span>
              <span className="text-xs text-slate-600">
                Tunable via low · high · xhigh settings
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Gemini 4 Models Comparison Table */}
      <div className="mb-12">
        <div className="max-w-3xl mx-auto text-center mb-6">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Gemini 4 Model Comparison
          </h3>
          <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
            Below is a comparison of the Gemini 4 models. We recommend prototyping advanced workflows or new product strategies with our frontier models, then scaling execution with a lower cost model.
          </p>
        </div>

        <div className="glass-card rounded-[28px] border border-slate-200/85 bg-white/95 shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80">
                  <th className="py-5 px-5 w-[17%] align-middle">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Model Tier
                    </span>
                  </th>
                  {GEMINI_4_COMPARISON.map((model) => (
                    <th
                      key={model.id}
                      className={`py-5 px-4 w-[20.75%] align-middle ${
                        model.featured ? 'bg-sky-50/50' : ''
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-full py-2 px-3 rounded-full text-xs sm:text-sm font-bold tracking-tight text-center ${model.pillClass}`}
                      >
                        {model.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/75 text-xs sm:text-[13px] text-slate-700">
                {/* Best For */}
                <tr>
                  <th scope="row" className="py-4 px-5 font-bold text-blue-700 align-top">
                    Best For
                  </th>
                  {GEMINI_4_COMPARISON.map((model) => (
                    <td
                      key={model.id}
                      className={`py-4 px-4 align-top leading-relaxed text-slate-700 ${
                        model.featured ? 'bg-sky-50/40 font-medium text-slate-800' : ''
                      }`}
                    >
                      {model.bestFor}
                    </td>
                  ))}
                </tr>

                {/* Quality */}
                <tr>
                  <th scope="row" className="py-4 px-5 font-bold text-blue-700 align-middle">
                    Quality
                  </th>
                  {GEMINI_4_COMPARISON.map((model) => (
                    <td
                      key={model.id}
                      className={`py-4 px-4 align-middle ${model.featured ? 'bg-sky-50/40' : ''}`}
                    >
                      {renderQualityStars(model.qualityStars)}
                    </td>
                  ))}
                </tr>

                {/* Price */}
                <tr>
                  <th scope="row" className="py-4 px-5 align-middle">
                    <span className="font-bold text-blue-700 block">Price</span>
                    <span className="text-[11px] font-medium text-slate-500 block leading-snug mt-0.5">
                      $/1M In / Out (1M flat)
                    </span>
                  </th>
                  {GEMINI_4_COMPARISON.map((model) => (
                    <td
                      key={model.id}
                      className={`py-4 px-4 align-middle font-heading text-sm sm:text-base font-extrabold text-slate-900 ${
                        model.featured ? 'bg-sky-50/40' : ''
                      }`}
                    >
                      {model.price}
                    </td>
                  ))}
                </tr>

                {/* Thinking levels */}
                <tr>
                  <th scope="row" className="py-4 px-5 align-middle">
                    <span className="font-bold text-blue-700 block">Thinking levels</span>
                    <span className="text-[11px] font-medium text-slate-400 block mt-0.5">
                      Bold = default
                    </span>
                  </th>
                  {GEMINI_4_COMPARISON.map((model) => (
                    <td
                      key={model.id}
                      className={`py-4 px-4 align-middle leading-relaxed ${
                        model.featured ? 'bg-sky-50/40' : ''
                      }`}
                    >
                      {model.thinkingLevels.map((lvl, idx) => (
                        <React.Fragment key={lvl.label}>
                          {lvl.isDefault ? (
                            <strong className="font-extrabold text-slate-900">{lvl.label}</strong>
                          ) : (
                            <span>{lvl.label}</span>
                          )}
                          {idx < model.thinkingLevels.length - 1 ? ', ' : ''}
                        </React.Fragment>
                      ))}
                    </td>
                  ))}
                </tr>

                {/* Speed */}
                <tr>
                  <th scope="row" className="py-4 px-5 font-bold text-blue-700 align-middle">
                    Speed
                  </th>
                  {GEMINI_4_COMPARISON.map((model) => (
                    <td
                      key={model.id}
                      className={`py-4 px-4 align-middle ${model.featured ? 'bg-sky-50/40' : ''}`}
                    >
                      {renderSpeedRockets(model.speedRockets)}
                    </td>
                  ))}
                </tr>

                {/* Top use cases */}
                <tr>
                  <th scope="row" className="py-4 px-5 font-bold text-blue-700 align-top">
                    Top use cases
                  </th>
                  {GEMINI_4_COMPARISON.map((model) => (
                    <td
                      key={model.id}
                      className={`py-4 px-4 align-top ${model.featured ? 'bg-sky-50/40' : ''}`}
                    >
                      <ul className="space-y-1.5 list-disc pl-4 marker:text-slate-400 leading-snug">
                        {model.topUseCases.map((useCase) => (
                          <li key={useCase}>{useCase}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Availability */}
                <tr>
                  <th scope="row" className="py-4 px-5 font-bold text-blue-700 align-top">
                    Availability
                  </th>
                  {GEMINI_4_COMPARISON.map((model) => (
                    <td
                      key={model.id}
                      className={`py-4 px-4 align-top text-xs text-slate-600 leading-relaxed space-y-1 ${
                        model.featured ? 'bg-sky-50/40' : ''
                      }`}
                    >
                      {model.availability.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Engineering Team Line Up (5-Card Persona Grid) */}
      <div className="mb-12">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Think of Them as Your Engineering Team Line Up
          </h3>
          <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
            You can also think of these models as your engineering team line up ... and suddenly they will start to make a lot more sense!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {ENGINEERING_TEAM_LINEUP.map((persona) => (
            <div
              key={persona.id}
              className={`rounded-[24px] p-5 flex flex-col justify-between text-center transition-all duration-300 ${
                persona.featured
                  ? 'bg-sky-50/90 border-2 border-blue-500 shadow-lg shadow-blue-500/10 hover:-translate-y-1'
                  : 'glass-card glass-card-hover border border-slate-200/85 bg-white/95'
              }`}
            >
              <div>
                {/* Circular Animal Portrait */}
                <div className="flex justify-center mb-4">
                  <div
                    className={`w-20 h-20 rounded-full overflow-hidden shadow-md ${
                      persona.featured
                        ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-sky-50'
                        : 'ring-2 ring-slate-200/90 ring-offset-2 ring-offset-white'
                    }`}
                  >
                    <img
                      src={AVATAR_MAP[persona.avatarKey]}
                      alt={`${persona.modelName} — ${persona.role}`}
                      className="w-full h-full object-cover scale-[1.06]"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Role Tag */}
                <div
                  className={`text-[11px] font-extrabold uppercase tracking-wider mb-1 flex items-center justify-center gap-1 ${persona.roleColorClass}`}
                >
                  {persona.featured && <Sparkles className="w-3 h-3 text-blue-600 shrink-0" />}
                  <span>{persona.role}</span>
                </div>

                {/* Model Name */}
                <h4 className="font-heading text-base font-extrabold text-slate-900 mb-3">
                  {persona.modelName}
                </h4>

                {/* Description */}
                <p
                  className={`text-xs leading-relaxed ${
                    persona.featured ? 'text-slate-800 font-medium' : 'text-slate-600'
                  }`}
                >
                  {persona.description}
                </p>

                {persona.footnote && (
                  <p className="text-[11px] text-slate-400 italic mt-2.5">
                    {persona.footnote}
                  </p>
                )}
              </div>

              {/* Hand Them Footer */}
              <div
                className={`mt-5 pt-4 border-t ${
                  persona.featured ? 'border-blue-200/80' : 'border-slate-200/75'
                }`}
              >
                <span
                  className={`text-[10px] font-extrabold uppercase tracking-wider block mb-1.5 ${persona.roleColorClass}`}
                >
                  Hand Them
                </span>
                <p
                  className={`text-xs leading-snug lg:min-h-[3.25rem] ${
                    persona.featured ? 'text-slate-900 font-semibold' : 'text-slate-600'
                  }`}
                >
                  {persona.handThem}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Me CTA Strip */}
        <div className="mt-7 glass-card rounded-2xl px-6 py-4 border border-sky-200/80 bg-white/85 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-medium text-slate-700 text-center sm:text-left">
            Message me anytime if you have any questions.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <a
              href={CONNECT_LINKS.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-bold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 flex items-center gap-1.5 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>Message on LinkedIn</span>
            </a>
            <a
              href={CONNECT_LINKS.meetAshley}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Time with Ashley</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Compute Savings Plan for Open Models on GCP */}
      <div className="glass-card rounded-[32px] p-6 sm:p-10 mb-12 border-2 border-lime-300/90 bg-gradient-to-br from-white via-lime-50/40 to-emerald-50/30 shadow-lg relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-lime-900 border border-lime-300 text-xs font-extrabold uppercase tracking-wider">
                <Dumbbell className="w-3.5 h-3.5 text-lime-700" />
                Open Models &amp; Cost Optimization
              </span>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Flexible CUDs &amp; Model-as-a-Service (MaaS)
              </span>
            </div>

            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Compute Savings Plan for Open Models on GCP
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed max-w-3xl">
              Deploy and scale leading open-weight and third-party models on Google Cloud—either via managed <strong>Model-as-a-Service (MaaS)</strong> endpoints in Vertex AI or self-hosted GPU/TPU clusters—and pair them with a <strong>Google Cloud Compute Savings Plan (Flexible CUDs)</strong> to significantly reduce committed compute spend.
            </p>

            {/* Supported Open Models Pills */}
            <div className="mt-4 pt-4 border-t border-lime-200/70">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-2">
                Supported Open Models Ecosystem
              </span>
              <div className="flex flex-wrap gap-2">
                {['Kimi', 'Qwen', 'Llama', 'DeepSeek', 'GLM', 'Gemma', 'MiniMax'].map((openModel) => (
                  <span
                    key={openModel}
                    className="px-3 py-1.5 rounded-xl bg-white/95 border border-lime-300/90 text-slate-800 text-xs font-extrabold shadow-2xs flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-lime-600 shrink-0" />
                    {openModel}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Links Column */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href={CONNECT_LINKS.openModelsMaas}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-lime-600 hover:from-emerald-500 hover:to-lime-500 shadow-md shadow-lime-500/20 flex items-center justify-between gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>How to Use Open Models on GCP</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>

            <a
              href={CONNECT_LINKS.computeSavingsPlan}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-lime-50 border-2 border-lime-300/90 shadow-xs flex items-center justify-between gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>How to Provision Savings Plan</span>
              <ExternalLink className="w-4 h-4 text-lime-700 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      {/* Developer Safety, Budget Alerts & Deprecation Schedule Bento Grid */}
      <div className="mb-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold tracking-wider text-sky-700 uppercase block mb-1">
            Production Readiness &amp; Governance
          </span>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-800">
            Safety Guardrails, Cost Controls &amp; Lifecycle
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Key operational resources for founders and engineering teams deploying production AI agents.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GOVERNANCE_RESOURCES.map((resource) => (
            <div
              key={resource.id}
              className="glass-card glass-card-hover rounded-[24px] p-6 flex flex-col justify-between border border-slate-200/80 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center shadow-xs">
                    {getGovernanceIcon(resource.icon)}
                  </div>
                  <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${resource.badgeBg}`}>
                    {resource.badge}
                  </span>
                </div>

                <h4 className="font-heading text-lg font-bold text-slate-800 group-hover:text-sky-700 transition-colors mb-2">
                  {resource.title}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {resource.description}
                </p>

                {resource.keyHighlights && (
                  <div className="space-y-1.5 mb-6 pt-3 border-t border-slate-100">
                    {resource.keyHighlights.map((hl, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <a
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-2xs flex items-center justify-between transition-all group-hover:border-sky-300 cursor-pointer"
              >
                <span>{resource.ctaText}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-600 transition-colors" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Banner: Onboard Your Agent to Google Cloud Marketplace */}
      <div className="glass-card rounded-[28px] p-6 sm:p-8 border border-sky-200/90 bg-gradient-to-r from-sky-100/70 via-white to-sky-50 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-sky-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-sky-200">
            <Store className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-sky-800 bg-sky-200/80 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Partner Program
            </span>
            <h3 className="font-heading text-xl font-bold text-slate-800 mt-1">
              Onboard Your Agent to Google Cloud Marketplace
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Publish your AI agents directly to enterprise Google Cloud accounts and accelerate partner co-selling.
            </p>
          </div>
        </div>

        <a
          href={CONNECT_LINKS.marketplaceDocs}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-5 py-3 rounded-2xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-900 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
        >
          <span>Marketplace Onboarding Docs</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
