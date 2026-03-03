import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ArrowRight, Cpu, Layers, Activity, Shield, Box, Sun, Moon, MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react';
import { motion } from 'framer-motion';

import { ContactCard } from "@/components/ui/contact-card";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const Spline = lazy(() => import('@splinetool/react-spline'));

function App() {
  const [theme, setTheme] = useState('dark');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      const response = await fetch('https://hook.us2.make.com/mhgo84hpyctuqxjau0ttk1he2i78age4', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
    setIsSubmitting(false);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.body.className = newTheme === 'light' ? 'light-theme' : '';
  };

  useEffect(() => {
    // Sync theme on mount
    document.body.className = theme === 'light' ? 'light-theme' : '';
  }, [theme]);

  // Spline 3D Scene lazy wrapper
  const SplineScene = () => {
    const [loaded, setLoaded] = useState(false);
    return (
      <>
        {!loaded && (
          <div className="spline-loader">
            <div className="spinner" />
          </div>
        )}
        <div style={{ width: '100%', height: '100%' }}>
          <Spline
            scene="https://prod.spline.design/7UxCtmShKHFbdBp1/scene.splinecode"
            onLoad={() => setLoaded(true)}
            style={{
              opacity: loaded ? 1 : 0,
              transition: 'opacity 0.5s',
              width: '100%',
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              transform: 'scale(1.20)',
              transformOrigin: 'center center'
            }}
          />
        </div>
      </>
    );
  };

  return (
    <>
      <nav className="flex-between">
        <div className="logo">Onyx Ai Systems</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
          <button
            onClick={toggleTheme}
            className="btn btn-outline"
            style={{ padding: '0.5rem', borderRadius: '50%', minWidth: '40px', height: '40px' }}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section hero">
        <div className="spline-wrapper">
          <Suspense fallback={
            <div className="spline-loader">
              <div className="spinner" />
            </div>
          }>
            <SplineScene />
          </Suspense>
        </div>

        <div className="container relative z-10" style={{ zIndex: 10, pointerEvents: 'none' }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ maxWidth: '800px', pointerEvents: 'none' }}
          >
            <span className="hero-subtitle">The Future of Intelligence</span>
            <h1 className="font-display text-huge">
              A CLEAR AI PLAN<br />
              FOR YOUR BUSINESS
            </h1>
            <p className="text-body" style={{ maxWidth: '500px', marginBottom: '2rem' }}>
              We build intelligent systems for forward-thinking companies.
              Accelerate your growth with scalable, flexible, and powerful AI models.
            </p>
            <div style={{ display: 'flex', gap: '1rem', pointerEvents: 'auto', justifyContent: 'center' }}>
              <a href="#contact" className="btn">
                Start Building <ArrowRight size={20} />
              </a>
              <a href="#features" className="btn btn-outline">
                Explore Tech
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-container">
        <div className="marquee-content">
          <span className="marquee-item">NEURAL NETWORKS</span>
          <span className="marquee-item">MACHINE LEARNING</span>
          <span className="marquee-item">GENERATIVE AI</span>
          <span className="marquee-item">COMPUTER VISION</span>
          <span className="marquee-item">PREDICTIVE ANALYTICS</span>
          {/* Duplicate for infinite effect */}
          <span className="marquee-item">NEURAL NETWORKS</span>
          <span className="marquee-item">MACHINE LEARNING</span>
          <span className="marquee-item">GENERATIVE AI</span>
          <span className="marquee-item">COMPUTER VISION</span>
          <span className="marquee-item">PREDICTIVE ANALYTICS</span>
        </div>
      </div>

      {/* Section 2 */}
      <section id="features" className="services-section">
        <div className="container">
          <h2 className="services-header">
            Turn repetitive work into time-saving systems.
          </h2>
          <div className="services-list">

            <div className="service-row">
              <div className="service-number">/ 01</div>
              <div className="service-title">AI CONSULTING &<br />STRATEGY</div>
              <div className="service-image-wrapper">
                <img src="/ai_consulting.png" alt="AI Consulting" />
              </div>
              <div className="service-description">
                <div className="service-text">
                  WHETHER YOU'RE JUST EXPLORING POSSIBILITIES OR LOOKING TO SCALE EXISTING TOOLS, WE BUILD A CLEAR PLAN THAT ALIGNS WITH YOUR GOALS.
                </div>
                <div className="service-tags">
                  <span>#AICONSULTING</span>
                  <span>#BUSINESSAUTOMATION</span>
                </div>
              </div>
            </div>

            <div className="service-row">
              <div className="service-number">/ 02</div>
              <div className="service-title">WORKFLOW<br />AUTOMATION</div>
              <div className="service-image-wrapper">
                <img src="/workflow_automation.png" alt="Workflow Automation" />
              </div>
              <div className="service-description">
                <div className="service-text">
                  WE DESIGN AND DEPLOY AUTOMATION SYSTEMS THAT TAKE REPETITIVE TASKS OFF YOUR PLATE - FROM HANDLING EMAILS AND REPORTS TO STREAMLINING ADMIN AND CUSTOMER SERVICE PROCESSES.
                </div>
                <div className="service-tags">
                  <span>#SAVETIME</span>
                  <span>#WORKSMARTER</span>
                  <span>#NOMOREMANUALWORK</span>
                </div>
              </div>
            </div>

            <div className="service-row">
              <div className="service-number">/ 03</div>
              <div className="service-title">CUSTOM AI TOOLS &<br />INTEGRATIONS</div>
              <div className="service-image-wrapper">
                <img src="/custom_tools.png" alt="Custom AI Tools" />
              </div>
              <div className="service-description">
                <div className="service-text">
                  NEED SOMETHING MORE SPECIFIC? WE DEVELOP LIGHTWEIGHT AI SOLUTIONS TAILORED TO YOUR OPERATIONS - FROM DATA ANALYSIS TOOLS TO SMART ASSISTANTS.
                </div>
                <div className="service-tags">
                  <span>#AITOOLS</span>
                  <span>#TAILOREDTECH</span>
                </div>
              </div>
            </div>

            <div className="service-row">
              <div className="service-number">/ 04</div>
              <div className="service-title">TEAM ONBOARDING<br />& TRAINING</div>
              <div className="service-image-wrapper">
                <img src="/team_training.png" alt="Team Onboarding" />
              </div>
              <div className="service-description">
                <div className="service-text">
                  AI ONLY WORKS WHEN YOUR TEAM KNOWS HOW TO USE IT. WE OFFER SIMPLE ONBOARDING, DOCUMENTATION, AND ONGOING SUPPORT TO MAKE SURE EVERYONE FEELS CONFIDENT - EVEN WITHOUT A TECHNICAL BACKGROUND.
                </div>
                <div className="service-tags">
                  <span>#AITRAINING</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Image / Gallery Section Placeholder */}
      <section className="section" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="grid-2">
            <div className="img-panel">
              {/* Image 1 will go here */}
              <img src="/workspace-placeholder.png" alt="AI Workspace" id="img-workspace" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h2 className="font-display text-medium" style={{ marginBottom: '2rem' }}>
                  BUILDING<br />THE FUTURE<br />OF WORK
                </h2>
                <p className="text-body">
                  We are redefining collaboration by introducing AI agents capable of reasoning, planning, and executing complex, multi-step tasks across fragmented enterprise tools.
                </p>
              </div>
              <div className="img-panel" style={{ height: '300px', marginTop: '2rem' }}>
                {/* Image 2 will go here */}
                <img src="/nodes-placeholder.png" alt="Abstract Nodes" id="img-nodes" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ textAlign: 'center', padding: '8rem 2rem 0' }}>
        <h2 className="footer-huge" style={{ margin: 0 }}>
          READY TO <span>DOMINATE?</span>
        </h2>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="section relative flex size-full w-full items-center justify-center p-4" style={{ padding: '8rem 2rem 4rem' }}>
        <div className="mx-auto w-full max-w-5xl">
          <ContactCard
            title="Get in touch"
            description="If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day."
            contactInfo={[
              {
                icon: MailIcon,
                label: 'Email',
                value: 'edgar@onyxaisystems.com',
              },
              {
                icon: PhoneIcon,
                label: 'Phone',
                value: '(915) 449-7334',
              },
              {
                icon: MapPinIcon,
                label: 'Address',
                value: 'El Paso Texas',
                className: 'col-span-2',
              }
            ]}
          >
            <form onSubmit={handleFormSubmit} className="w-full space-y-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" type="text" required value={formData.name} onChange={handleInputChange} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required value={formData.email} onChange={handleInputChange} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" value={formData.phone} onChange={handleInputChange} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" required value={formData.message} onChange={handleInputChange} />
              </div>

              {submitStatus === 'success' && (
                <p style={{ color: '#4ade80', fontSize: '0.875rem' }}>Thank you! We have received your message.</p>
              )}
              {submitStatus === 'error' && (
                <p style={{ color: '#f87171', fontSize: '0.875rem' }}>Something went wrong. Please try again later.</p>
              )}

              <Button className="w-full" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Submit'}
              </Button>
            </form>
          </ContactCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem', paddingBottom: '2rem', display: 'block' }}>
        <div className="footer-bottom" style={{ borderTop: 'none', margin: 0, padding: 0 }}>
          <div>© {new Date().getFullYear()} ONYX AI SYSTEMS. ALL RIGHTS RESERVED.</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>TERMS</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>PRIVACY</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
