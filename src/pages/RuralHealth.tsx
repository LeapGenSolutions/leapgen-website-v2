'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Shield, Check, FileText, Activity, Users, Settings, Plus, Info, ShieldCheck, Heart, Menu, X } from 'lucide-react'
import SEO from '@/components/SEO'
import { GradientButton } from '@/components/ui/gradient-button'

const RuralHealth = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const fadeInUp = {
    hidden: { opacity: 1, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const problems = [
    { 
      title: "Clinician burnout", 
      desc: "Hours of after-visit charting push experienced providers out of the communities that can least afford to lose them." 
    },
    { 
      title: "Access gaps", 
      desc: "Every hour spent on documentation is an hour not spent seeing patients, lengthening waits across thin rural networks." 
    },
    { 
      title: "Fragmented data", 
      desc: "Disconnected tools leave care teams without the clean, structured record that coordination and value-based care depend on." 
    }
  ]

  const cards = [
    { 
      icon: FileText, 
      title: "AI Scribe", 
      desc: "Ambient capture drafts structured SOAP notes in seconds; the clinician reviews, edits, and signs before anything enters the record." 
    },
    { 
      icon: Activity, 
      title: "Value-Based Care", 
      desc: "Structured documentation supports accurate risk and HCC capture, cleaner claims, and quality-measure performance." 
    },
    { 
      icon: Users, 
      title: "Patient Outreach", 
      desc: "Reminders, no-show reduction, post-discharge follow-up, medication adherence, and chronic-care check-ins." 
    },
    { 
      icon: Settings, 
      title: "Analytics", 
      desc: "Population-health risk identification, care-gap closure, and ready-made reporting for CMS and state requirements." 
    },
    { 
      icon: Plus, 
      title: "EHR Integration", 
      desc: "Native HL7 and FHIR write-back to Epic, Oracle Health (Cerner), and MEDITECH — the EHR stays the system of record." 
    },
    { 
      icon: Info, 
      title: "Recommendations", 
      desc: "Evidence-aligned, clinician-facing suggestions surfaced inside the workflow, not bolted on after the visit." 
    },
    { 
      icon: ShieldCheck, 
      title: "UpToDate Integration", 
      desc: "Point-of-care clinical evidence at the moment of decision, embedded in the encounter." 
    },
    { 
      icon: Heart, 
      title: "Patient Portal", 
      desc: "Connects patients with their care team for visit summaries, pre-visit preparation, and clinician follow-up." 
    }
  ]

  const priorities = [
    { 
      num: 1, 
      title: "Chronic disease prevention & treatment", 
      desc: "Evidence-based, measurable interventions.", 
      tags: ["Analytics", "Recommendations", "Real-time gap closure"] 
    },
    { 
      num: 2, 
      title: "Provider payments for items & services", 
      desc: "Cleaner claims and reduced clinician burden.", 
      tags: ["AI Scribe", "Real-time coding", "VBC"] 
    },
    { 
      num: 3, 
      title: "Consumer-facing technology solutions", 
      desc: "Prevention and management in patients' hands.", 
      tags: ["Patient Portal", "Voice intake", "Outreach"] 
    },
    { 
      num: 4, 
      title: "Training & technical assistance for tech", 
      desc: "Adoption of AI and advanced technologies.", 
      tags: ["Implementation & training methodology"] 
    },
    { 
      num: 5, 
      title: "Recruit & retain rural workforce", 
      desc: "Less burnout keeps clinicians in place.", 
      tags: ["AI Scribe", "Voice agent"] 
    },
    { 
      num: 6, 
      title: "IT advances & cybersecurity", 
      desc: "Efficiency, security, and better outcomes.", 
      tags: ["EHR integration", "Private-tenant security"] 
    },
    { 
      num: 7, 
      title: "Optimize delivery systems", 
      desc: "Identify and strengthen service lines.", 
      tags: ["Analytics", "Recommendations"] 
    },
    { 
      num: 8, 
      title: "OUD/SUD & mental health access", 
      desc: "Support behavioral health across settings.", 
      tags: ["Behavioral-health scribe", "Outreach"] 
    },
    { 
      num: 9, 
      title: "Value-based care & APMs", 
      desc: "Innovative models and payment arrangements.", 
      tags: ["VBC module", "Real-time HCC", "Analytics"] 
    },
    { 
      num: 10, 
      title: "Facility infrastructure & equipment", 
      desc: "Supporting secure clinical hardware.", 
      tags: ["Secure mobile & dictation equipment"] 
    },
    { 
      num: 11, 
      title: "Local & regional partnerships", 
      desc: "Quality, stability, and expanded access.", 
      tags: ["Consortium model", "Interoperability"] 
    }
  ]

  const navLinks = [
    { label: "Platform", href: "#platform" },
    { label: "Agents", href: "#agents" },
    { label: "RHT Priorities", href: "#priorities" },
    { label: "Compliance", href: "#trust" }
  ]

  return (
    <div className="min-h-screen bg-[#0a0512] text-[#b9afd4] font-sans selection:bg-[#9b4dde]/30 selection:text-white relative">
      <SEO 
        title="Seismic Connect for Rural Health Transformation | LeapGen.AI"
        description="Ambient clinical AI for the CMS Rural Health Transformation Program. Seismic Connect reduces documentation burden, expands rural access, and maps to all 11 CMS RHT priorities."
        url="https://leapgen.ai/rural-health"
      />

      {/* Standalone Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0a0512]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 hover:opacity-95 transition-opacity">
            <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 32 32" aria-hidden="true">
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#c65ce6"/>
                  <stop offset="1" stop-color="#3b6ef5"/>
                </linearGradient>
              </defs>
              <g stroke="url(#g)" stroke-width="3.4" stroke-linecap="round">
                <line x1="16" y1="4" x2="16" y2="28"/>
                <line x1="4" y1="16" x2="28" y2="16"/>
                <line x1="7.5" y1="7.5" x2="24.5" y2="24.5"/>
                <line x1="24.5" y1="7.5" x2="7.5" y2="24.5"/>
              </g>
            </svg>
            <div>
              <span className="font-display font-semibold text-white text-lg block leading-none">Leapgen AI Corp</span>
              <span className="font-sans text-[10px] tracking-widest text-[#8b81a6] uppercase mt-1 block">Seismic Connect</span>
            </div>
          </a>

          {/* Desktop Nav links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className="hover:text-white transition-colors relative after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-[#c65ce6] after:to-[#3b6ef5] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact">
              <GradientButton variant="animated" size="sm">
                Partner with us
              </GradientButton>
            </a>
          </nav>

          {/* Mobile menu toggle */}
          <button 
            className="md:hidden text-white hover:text-[#c65ce6] transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0a0512] border-b border-white/10 px-6 py-6 flex flex-col gap-4 text-sm font-medium"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  className="hover:text-white transition-colors py-2 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a 
                href="#contact" 
                className="mt-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <GradientButton variant="animated" className="w-full">
                  Partner with us
                </GradientButton>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <span id="top" className="absolute top-0" />

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-[#9b4dde] blur-[120px] opacity-25 pointer-events-none z-0" />
      <div className="absolute top-[300px] left-0 w-[460px] h-[460px] bg-[#3b6ef5] blur-[120px] opacity-20 pointer-events-none z-0" />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-20 px-6 max-w-7xl mx-auto z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="max-w-4xl"
        >
          <span className="text-xs uppercase tracking-[0.24em] font-semibold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent mb-6 block">
            CMS Rural Health Transformation Program
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6 font-display">
            Ambient clinical AI built for <span className="bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent">rural</span> health systems.
          </h1>
          <p className="text-lg md:text-xl text-[#cfc6e6] max-w-3xl leading-relaxed mb-8">
            Seismic Connect gives rural and underserved providers back their time — turning every patient conversation into a structured, review-ready note, and uniting documentation, value-based care, outreach, and patients on one compliant platform.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-16">
            <a href="#contact">
              <GradientButton variant="animated" size="lg">
                Partner with your state &rarr;
              </GradientButton>
            </a>
            <a href="#platform">
              <GradientButton variant="secondary" size="lg">
                Explore the platform
              </GradientButton>
            </a>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent font-display">up to 79%</div>
              <div className="text-xs text-[#8b81a6] mt-2">less documentation time in current deployments</div>
            </div>
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent font-display">11 / 11</div>
              <div className="text-xs text-[#8b81a6] mt-2">CMS RHT priorities the platform maps to</div>
            </div>
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent font-display">HL7 &middot; FHIR</div>
              <div className="text-xs text-[#8b81a6] mt-2">native write-back to certified EHRs</div>
            </div>
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent font-display">Private-tenant</div>
              <div className="text-xs text-[#8b81a6] mt-2">data never used to train foundation models</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* The Rural Reality (Problem) Section */}
      <section className="bg-[#100823]/60 py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-3xl mb-12"
          >
            <span className="text-xs uppercase tracking-[0.24em] font-semibold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent mb-4 block">
              The rural reality
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4 font-display">
              Fewer clinicians, longer distances, more paperwork.
            </h2>
            <p className="text-lg text-[#cfc6e6] leading-relaxed">
              Rural providers carry the same administrative load as urban systems with a fraction of the staff. Documentation crowds out care, drives burnout, and shrinks already-scarce capacity. RHT funding exists to change that — and the right technology is how states turn dollars into measurable outcomes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {problems.map((prob, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="p-6 bg-white/[0.02] border-t border-purple-500/30 border-x border-b border-white/5 rounded-xl hover:border-purple-500 transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-white mb-3 font-display">{prob.title}</h3>
                <p className="text-sm text-[#b9afd4] leading-relaxed">{prob.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Platform Section */}
      <section id="platform" className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-3xl mb-12"
        >
          <span className="text-xs uppercase tracking-[0.24em] font-semibold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent mb-4 block">
            The Seismic Connect platform
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4 font-display">
            One platform, the full continuum of rural care.
          </h2>
          <p className="text-lg text-[#cfc6e6]">
            Capture, document, coordinate, and engage — with the certified EHR always the system of record and a clinician reviewing and signing every note.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="bg-[#180e30] border border-white/5 rounded-2xl p-6 hover:border-[#9b4dde] hover:shadow-[0_22px_50px_-24px_rgba(155,77,222,0.3)] transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-[#9b4dde] to-[#3b6ef5] flex items-center justify-center text-white mb-4 shadow-lg shadow-[#9b4dde]/30">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-md font-bold text-white mb-2 font-display">{card.title}</h3>
                <p className="text-xs text-[#b9afd4] leading-relaxed">{card.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Agents Section */}
      <section id="agents" className="bg-[#100823]/60 py-20 px-6 border-y border-white/5 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[520px] h-[520px] bg-[#3b6ef5] blur-[120px] opacity-[0.1] pointer-events-none z-0" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-3xl mb-12"
          >
            <span className="text-xs uppercase tracking-[0.24em] font-semibold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent mb-4 block">
              The engine underneath
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4 font-display">
              Three AI agents. Many rural use cases.
            </h2>
            <p className="text-lg text-[#cfc6e6]">
              The same agents that power the scribe extend across the rural care journey — so a single investment compounds into many programs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-gradient-to-b from-white/[0.045] to-white/[0.015] border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
            >
              <div className="text-3xl font-extrabold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent font-display">01</div>
              <h3 className="text-xl font-bold text-white my-4 font-display">Transcription agent</h3>
              <ul className="space-y-3">
                {["Ambient clinical notes", "Multilingual medical interpretation", "Telehealth visit documentation", "Nurse-triage & care-coordination logs"].map((li, i) => (
                  <li key={i} className="text-sm text-[#b9afd4] flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#9b4dde] to-[#3b6ef5] mt-1.5 flex-shrink-0" />
                    {li}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-gradient-to-b from-white/[0.045] to-white/[0.015] border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
            >
              <div className="text-3xl font-extrabold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent font-display">02</div>
              <h3 className="text-xl font-bold text-white my-4 font-display">Voice agent</h3>
              <ul className="space-y-3">
                {["Appointment reminders & no-show reduction", "Post-discharge & adherence follow-up", "Pre-visit intake", "After-hours nurse line & RPM triage"].map((li, i) => (
                  <li key={i} className="text-sm text-[#b9afd4] flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#9b4dde] to-[#3b6ef5] mt-1.5 flex-shrink-0" />
                    {li}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-gradient-to-b from-white/[0.045] to-white/[0.015] border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
            >
              <div className="text-3xl font-extrabold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent font-display">03</div>
              <h3 className="text-xl font-bold text-white my-4 font-display">Real-time agent</h3>
              <ul className="space-y-3">
                {["Point-of-care decision support", "Real-time HCC / risk coding", "Live quality-gap (HEDIS/Stars) closure", "Prior-authorization gap analysis"].map((li, i) => (
                  <li key={i} className="text-sm text-[#b9afd4] flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#9b4dde] to-[#3b6ef5] mt-1.5 flex-shrink-0" />
                    {li}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Priorities Section */}
      <section id="priorities" className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-3xl mb-12"
        >
          <span className="text-xs uppercase tracking-[0.24em] font-semibold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent mb-4 block">
            Aligned to the program
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4 font-display">
            Mapped to all 11 CMS RHT priorities.
          </h2>
          <p className="text-lg text-[#cfc6e6]">
            States don't have to translate a vendor's features into the program's language — Seismic Connect already speaks it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-2">
          {priorities.map((prio, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="flex gap-4 py-5 border-b border-white/5 items-start"
            >
              <div className="text-xl font-extrabold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent font-display w-8 flex-shrink-0 mt-0.5">
                {prio.num}
              </div>
              <div>
                <h3 className="text-md font-bold text-white mb-1 font-display">{prio.title}</h3>
                <p className="text-xs text-[#b9afd4] mb-2">{prio.desc}</p>
                <div className="text-[10px] font-semibold text-[#62a0ff] uppercase tracking-wider">
                  {prio.tags.join(" • ")}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust & Compliance Section */}
      <section id="trust" className="bg-[#100823]/60 py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-3xl mb-12"
          >
            <span className="text-xs uppercase tracking-[0.24em] font-semibold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent mb-4 block">
              Built for public trust
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight font-display">
              Compliant, private, and human-led.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-[#180e30] border border-white/5 rounded-xl p-6"
            >
              <h3 className="text-md font-bold text-white mb-3 flex items-center gap-3 font-display">
                <Shield className="w-5 h-5 text-[#c65ce6]" />
                Data sovereignty
              </h3>
              <p className="text-xs text-[#b9afd4] leading-relaxed">
                Encounter data is processed in an isolated, private-tenant environment and is contractually excluded from foundation-model training.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-[#180e30] border border-white/5 rounded-xl p-6"
            >
              <h3 className="text-md font-bold text-white mb-3 flex items-center gap-3 font-display">
                <Check className="w-5 h-5 text-[#c65ce6]" />
                Human in the loop
              </h3>
              <p className="text-xs text-[#b9afd4] leading-relaxed">
                Every AI-drafted note is reviewed, edited, and electronically signed by the attending clinician before it enters the record.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-[#180e30] border border-white/5 rounded-xl p-6"
            >
              <h3 className="text-md font-bold text-white mb-3 flex items-center gap-3 font-display">
                <Shield className="w-5 h-5 text-[#c65ce6]" />
                Standards &amp; HIPAA
              </h3>
              <p className="text-xs text-[#b9afd4] leading-relaxed">
                HL7 and FHIR interoperability with certified EHRs, HIPAA-compliant architecture, and federal grant administration aligned to 2 CFR Part 200 (as adopted by HHS at 2 CFR Part 300).
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="relative overflow-hidden py-24 px-6 text-center z-10 border-t border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[540px] h-[540px] bg-[#9b4dde] blur-[120px] opacity-30 pointer-events-none z-0" />
        <div className="max-w-3xl mx-auto relative z-10">
          <span className="text-xs uppercase tracking-[0.24em] font-semibold bg-gradient-to-r from-[#c65ce6] to-[#62a0ff] bg-clip-text text-transparent mb-6 block">
            Let's build it together
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4 font-display">
            Bring Seismic Connect to your rural health network.
          </h2>
          <p className="text-[#cfc6e6] mb-8 leading-relaxed">
            We partner with states, provider consortia, and health systems to deploy ambient clinical AI under the CMS Rural Health Transformation Program.
          </p>
          <div className="flex justify-center gap-4">
            <a href="mailto:partnerships@leapgen.ai">
              <GradientButton variant="animated" size="lg">
                Contact partnerships &rarr;
              </GradientButton>
            </a>
          </div>
        </div>
      </section>
      
      {/* Disclaimer Section */}
      <footer className="bg-black/40 py-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <a href="#top" className="flex items-center gap-3 hover:opacity-95 transition-opacity">
            <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 32 32" aria-hidden="true">
              <g stroke="url(#g)" stroke-width="3.4" stroke-linecap="round">
                <line x1="16" y1="4" x2="16" y2="28"/>
                <line x1="4" y1="16" x2="28" y2="16"/>
                <line x1="7.5" y1="7.5" x2="24.5" y2="24.5"/>
                <line x1="24.5" y1="7.5" x2="7.5" y2="24.5"/>
              </g>
            </svg>
            <div>
              <span className="font-display font-semibold text-white text-lg block leading-none">Leapgen AI Corp</span>
              <span className="font-sans text-[10px] tracking-widest text-[#8b81a6] uppercase mt-1 block">Seismic Connect</span>
            </div>
          </a>
          <div className="text-xs text-[#8b81a6]">
            &copy; {new Date().getFullYear()} Leapgen AI Corp. All rights reserved.
          </div>
        </div>
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] text-[#8b81a6] leading-relaxed max-w-4xl">
            Seismic Connect supports clinicians and care teams; AI-generated documentation is reviewed and signed by a licensed provider, and the certified EHR remains the system of record. Patient-facing features provide health information, visit preparation, and care navigation, and surface recommendations from the patient's own care team — they are not a substitute for professional medical advice, diagnosis, or treatment. Performance figures reflect results observed in current deployments and may vary by site.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default RuralHealth
