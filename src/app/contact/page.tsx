import SlideUp from '@/components/animations/SlideUp';
import FadeIn from '@/components/animations/FadeIn';
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer';

export default function Contact() {
  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-20 py-12">
      {/* Section 1: Header & Contact Cards */}
      <section className="mb-16">
        <SlideUp>
          <div className="mb-10">
            <h1 className="text-4xl lg:text-5xl font-black tracking-tight text-primary mb-4">Get in Touch</h1>
            <p className="text-secondary-text text-lg max-w-2xl">We are here to provide professional accounting and compliance support. Reach out to us through any of the channels below.</p>
          </div>
        </SlideUp>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerChildren={0.12}>
          <StaggerItem>
            <div className="flex flex-col gap-4 rounded-xl border border-border-gray bg-white p-8 shadow-sm h-full">
              <span className="material-symbols-outlined text-primary text-3xl">phone_in_talk</span>
              <div>
                <h3 className="text-lg font-bold text-primary">Phone</h3>
                <p className="text-secondary-text mt-1">099537 90920</p>
                <p className="text-secondary-text text-xs mt-2 uppercase tracking-widest font-semibold">Mon-Fri, 9am - 6pm</p>
              </div>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="flex flex-col gap-4 rounded-xl border border-border-gray bg-white p-8 shadow-sm h-full">
              <span className="material-symbols-outlined text-primary text-3xl">mail</span>
              <div>
                <h3 className="text-lg font-bold text-primary">Email</h3>
                <p className="text-secondary-text mt-1">contact@dineshvalecha.com</p>
                <p className="text-secondary-text text-xs mt-2 uppercase tracking-widest font-semibold">24/7 Response Support</p>
              </div>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="flex flex-col gap-4 rounded-xl border border-border-gray bg-white p-8 shadow-sm h-full">
              <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
              <div>
                <h3 className="text-lg font-bold text-primary">Office</h3>
                <p className="text-secondary-text mt-1">Number 4, 5A, Janakpuri</p>
                <p className="text-secondary-text text-xs mt-2 uppercase tracking-widest font-semibold">New Delhi 110058</p>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* Section 2: Form & Map */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-24">
        <SlideUp>
          <div className="bg-white rounded-xl border border-border-gray p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-secondary-text">Full Name</label>
                  <input className="w-full rounded-lg border border-border-gray bg-background-light p-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="John Doe" type="text"/>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-secondary-text">Email Address</label>
                  <input className="w-full rounded-lg border border-border-gray bg-background-light p-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="john@example.com" type="email"/>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-secondary-text">Service Type</label>
                <select className="w-full rounded-lg border border-border-gray bg-background-light p-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                  <option>GST Services</option>
                  <option>Trademark Registration</option>
                  <option>Startup Valuation</option>
                  <option>Accounting &amp; Taxation</option>
                  <option>Corporate Compliance</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-secondary-text">Your Message</label>
                <textarea className="w-full rounded-lg border border-border-gray bg-background-light p-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" placeholder="How can we help you?" rows={4}></textarea>
              </div>
              <button className="w-full md:w-auto min-w-[200px] bg-primary text-white font-bold py-4 px-8 rounded-full hover:bg-primary/90 transition-all shadow-lg active:scale-95" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </SlideUp>
        <FadeIn delay={0.3} className="h-full">
          <div className="h-full min-h-[400px] lg:min-h-full w-full rounded-xl overflow-hidden border border-border-gray relative bg-slate-200">
            <div className="absolute inset-0 bg-slate-100 flex items-center justify-center overflow-hidden">
              <div className="w-full h-full opacity-40 grayscale bg-cover bg-center" data-alt="Stylized grayscale city map background" data-location="New York" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBVAOB9jRdQ9UXg9wlt-f1Q1dr_v7RWQAL9VE__SFHW6-oydiFsKyxY550i-gcOLKqrdUPtDbuRYm4FTujt8mPGtd8TU-3C7EmYGjqRCnY_m8bpYA01p-ldzvUFRmq22m2uuz8-xJHNjLLepJFyoff2iJIJc2L_JnwWlk3eYaXBNqBosKn5nI-Tw832Y0v5o2w1I69IsL96W1xhF4j60bXfeKuXtsQ2dEn20UGckenLQogFJdiEHK1dS4U8jmc7BN6WuDoYDNKdIupv')"}}></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-4 rounded-xl shadow-2xl border border-border-gray flex items-center gap-4">
                  <div className="bg-primary text-white p-2 rounded-lg">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm text-primary">Dinesh Valecha &amp; Associates</p>
                    <p className="text-xs text-secondary-text">Janakpuri, New Delhi</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Section 3: FAQ Preview */}
      <section className="max-w-3xl mx-auto">
        <SlideUp>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-primary">Common Questions</h2>
            <p className="text-secondary-text mt-2">Quick answers to frequently asked inquiries.</p>
          </div>
        </SlideUp>
        <StaggerContainer className="space-y-4" staggerChildren={0.1}>
          <StaggerItem>
            <div className="border border-border-gray rounded-xl overflow-hidden bg-white">
              <details className="group">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-semibold text-primary">
                  What is the initial consultation fee?
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-secondary-text">
                  We offer a complimentary initial phone assessment for startups and businesses. Full strategy sessions and compliance work are billed at a flat rate depending on the service area.
                </div>
              </details>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="border border-border-gray rounded-xl overflow-hidden bg-white">
              <details className="group">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-semibold text-primary">
                  How long does it take to get a response?
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-secondary-text">
                  Our accounting team typically responds to all inquiries within one business day. For urgent compliance matters, please call our office directly.
                </div>
              </details>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="border border-border-gray rounded-xl overflow-hidden bg-white">
              <details className="group">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-semibold text-primary">
                  Do you handle cases nationwide?
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-secondary-text">
                  While we are headquartered in New Delhi, we handle central GST matters, trademark registrations, and digital compliance filings for businesses nationwide.
                </div>
              </details>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </section>
    </main>
  );
}
