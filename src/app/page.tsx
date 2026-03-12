import Link from 'next/link';
import SlideUp from '@/components/animations/SlideUp';
import FadeIn from '@/components/animations/FadeIn';
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-background-light pt-20 pb-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <SlideUp>
            <h1 className="text-4xl md:text-[56px] font-bold leading-[1.1] tracking-tight mb-6 max-w-4xl mx-auto text-primary">
              Reliable Chartered Accountant for Businesses &amp; Startups
            </h1>
          </SlideUp>
          <SlideUp delay={0.15}>
            <p className="text-secondary-text text-base md:text-lg max-w-2xl mx-auto mb-10">
              Professional accounting, GST, taxation, and compliance services for startups, businesses, and individuals.
            </p>
          </SlideUp>
          <SlideUp delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <Link href="/contact" className="bg-primary text-white px-8 py-4 rounded-full font-bold text-base w-full sm:w-auto hover:opacity-90 transition-opacity whitespace-nowrap">
                Book Consultation
              </Link>
              <a href="tel:09953790920" className="bg-white border border-border-gray text-primary px-8 py-4 rounded-full font-bold text-base w-full sm:w-auto hover:bg-slate-50 transition-colors whitespace-nowrap">
                Call Now: 099537 90920
              </a>
            </div>
          </SlideUp>
          <FadeIn delay={0.4} duration={0.8}>
            <div className="relative w-full aspect-[21/9] rounded-[20px] overflow-hidden shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Modern Office Interior" className="w-full h-full object-cover" data-alt="Interior of a modern high-end office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBINkgJ_L8p0kCHkXVZUHxkofazQaSjQ64T1FDbgmKFpgq5Kh7ynsLOJqup7BPpxu6kc9lOA6XycDpJEiz45PiKUl9dieQoHWVb4ViDwSztDcMpTiyezyvN9XsSEtKSyRpvKgFCcjtu1rkRfMpRvajZw9EJGkNPhsoYP38-yrsbJFo5k6Y-dgLZbkTIBfUlaLZjDZldpqBNJ2mLcZAMuLzDiAITL61viEnrYTIl5QTLDMbqFRq20Ih6ZYEVPfLwuOwr6ZEeNNKflcxR" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About/Mission Section */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <SlideUp>
              <h2 className="text-4xl font-bold mb-6 leading-tight text-primary">
                About Dinesh Valecha &amp; Associates
              </h2>
              <p className="text-secondary-text text-lg mb-4">
                Dinesh Valecha &amp; Associates is a trusted accounting firm based in Janakpuri, New Delhi. The firm provides professional services in taxation, GST registration, business compliance, trademark registration, and startup valuation.
              </p>
              <p className="text-secondary-text text-lg mb-8">
                With a strong focus on professionalism and regulatory compliance, the firm helps businesses operate smoothly while maintaining financial accuracy.
              </p>
              <Link href="/about-us" className="inline-flex items-center gap-2 text-primary font-bold group">
                Read Our Story
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </SlideUp>
            <FadeIn delay={0.2}>
              <div className="relative aspect-square rounded-[20px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="Professional accountants in a discussion" className="w-full h-full object-cover" data-alt="Two professionals smiling in a modern office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdCgHLnKCzPZpfADb10Ipz8MNtodeFtVgWRV-LrjtzISEy-5IghdYmBWW6nzCOTeL-G5AqnOsL3yGPD0l7UBQvo9fN9l3qCtZWlKXEG9VPw3JG8o8-xwwRSkVqJ6I5Jho8ryje2qToSmek2z426xAG8XudLMuh7WNUfUDFN92XHX3QlwJYXtEYy8HEL3lIUrG_xJK5QRHHLXe9vAeWKMuGripdMRRRr8NMlMhz_cAfmzWxi_SgBZxDs5tG95F2saP7gYdP9pNYR7qo" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background-light">
        <div className="max-w-[1200px] mx-auto px-6">
          <SlideUp className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-primary">Services Overview</h2>
            <p className="text-secondary-text max-w-2xl mx-auto">
              We provide comprehensive financial and compliance expertise to ensure your business thrives.
            </p>
          </SlideUp>
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerChildren={0.1}>
            <StaggerItem>
              <div className="bg-white p-8 rounded-[16px] border border-border-gray flex flex-col hover:shadow-lg transition-shadow h-full">
                <span className="material-symbols-outlined text-primary text-4xl mb-6">receipt_long</span>
                <h3 className="text-xl font-bold mb-3 text-primary">GST Services</h3>
                <p className="text-secondary-text mb-6 flex-grow">GST registration, return filing, and compliance support for businesses of all sizes.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="bg-white p-8 rounded-[16px] border border-border-gray flex flex-col hover:shadow-lg transition-shadow h-full">
                <span className="material-symbols-outlined text-primary text-4xl mb-6">copyright</span>
                <h3 className="text-xl font-bold mb-3 text-primary">Trademark Registration</h3>
                <p className="text-secondary-text mb-6 flex-grow">Protect your brand identity and intellectual assets with professional trademark filing and registration.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="bg-white p-8 rounded-[16px] border border-border-gray flex flex-col hover:shadow-lg transition-shadow h-full">
                <span className="material-symbols-outlined text-primary text-4xl mb-6">rocket_launch</span>
                <h3 className="text-xl font-bold mb-3 text-primary">Startup Financial Services</h3>
                <p className="text-secondary-text mb-6 flex-grow">Expert startup valuation, investor documentation, cap tables, and long-term financial planning.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="bg-white p-8 rounded-[16px] border border-border-gray flex flex-col hover:shadow-lg transition-shadow h-full">
                <span className="material-symbols-outlined text-primary text-4xl mb-6">account_balance</span>
                <h3 className="text-xl font-bold mb-3 text-primary">Accounting &amp; Taxation</h3>
                <p className="text-secondary-text mb-6 flex-grow">Accurate income tax filing, bookkeeping, accounting management, and reliable financial reporting.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="bg-white p-8 rounded-[16px] border border-border-gray flex flex-col hover:shadow-lg transition-shadow h-full">
                <span className="material-symbols-outlined text-primary text-4xl mb-6">corporate_fare</span>
                <h3 className="text-xl font-bold mb-3 text-primary">Corporate Compliance</h3>
                <p className="text-secondary-text mb-6 flex-grow">Strict corporate governance and regulatory compliance to ensure companies meet legal obligations.</p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SlideUp>
                <h2 className="text-4xl font-bold mb-8 leading-tight text-primary">
                  Why Choose Us
                </h2>
              </SlideUp>
              <StaggerContainer className="space-y-6" staggerChildren={0.12}>
                <StaggerItem>
                  <li className="flex items-start gap-4 list-none">
                    <div className="bg-primary/10 text-primary size-10 rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">star</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 text-primary">5.0 Google Rating</h4>
                      <p className="text-secondary-text">Highly rated by our clients for accuracy and speed.</p>
                    </div>
                  </li>
                </StaggerItem>
                <StaggerItem>
                  <li className="flex items-start gap-4 list-none">
                    <div className="bg-primary/10 text-primary size-10 rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">handshake</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 text-primary">Professional and Reliable Service</h4>
                      <p className="text-secondary-text">We maintain the highest standard of accountability in all our engagements.</p>
                    </div>
                  </li>
                </StaggerItem>
                <StaggerItem>
                  <li className="flex items-start gap-4 list-none">
                    <div className="bg-primary/10 text-primary size-10 rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">rocket</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 text-primary">Startup Friendly Consultancy</h4>
                      <p className="text-secondary-text">We go beyond taxes, offering crucial financial structuring for scaling startups.</p>
                    </div>
                  </li>
                </StaggerItem>
                <StaggerItem>
                  <li className="flex items-start gap-4 list-none">
                    <div className="bg-primary/10 text-primary size-10 rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">verified_user</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 text-primary">Compliance Experts</h4>
                      <p className="text-secondary-text">Deep understanding of local regulatory requirements so you never face penalties.</p>
                    </div>
                  </li>
                </StaggerItem>
                <StaggerItem>
                  <li className="flex items-start gap-4 list-none">
                    <div className="bg-primary/10 text-primary size-10 rounded-full flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">support_agent</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 text-primary">Personalized Client Support</h4>
                      <p className="text-secondary-text">Direct lines of communication and tailor-made solutions for your unique business.</p>
                    </div>
                  </li>
                </StaggerItem>
              </StaggerContainer>
            </div>
            <FadeIn delay={0.2}>
              <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="Team meeting" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBINkgJ_L8p0kCHkXVZUHxkofazQaSjQ64T1FDbgmKFpgq5Kh7ynsLOJqup7BPpxu6kc9lOA6XycDpJEiz45PiKUl9dieQoHWVb4ViDwSztDcMpTiyezyvN9XsSEtKSyRpvKgFCcjtu1rkRfMpRvajZw9EJGkNPhsoYP38-yrsbJFo5k6Y-dgLZbkTIBfUlaLZjDZldpqBNJ2mLcZAMuLzDiAITL61viEnrYTIl5QTLDMbqFRq20Ih6ZYEVPfLwuOwr6ZEeNNKflcxR" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Client Reviews Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start justify-between mb-16">
            <SlideUp>
              <div className="max-w-xl">
                <h2 className="text-4xl font-bold mb-4">Client Reviews</h2>
                <p className="text-gray-300 text-lg">Hear what our clients have to say about working with Dinesh Valecha &amp; Associates.</p>
              </div>
            </SlideUp>
            <FadeIn delay={0.2}>
              <div className="flex flex-col gap-2 bg-white/10 p-6 rounded-2xl border border-white/20">
                <div className="flex gap-1 text-yellow-400">
                  <span className="material-symbols-outlined fill-current">star</span>
                  <span className="material-symbols-outlined fill-current">star</span>
                  <span className="material-symbols-outlined fill-current">star</span>
                  <span className="material-symbols-outlined fill-current">star</span>
                  <span className="material-symbols-outlined fill-current">star</span>
                </div>
                <p className="text-xl font-bold">5.0 Overall Rating</p>
                <p className="text-sm text-gray-300">Based on 20+ Google Reviews</p>
              </div>
            </FadeIn>
          </div>

          <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerChildren={0.15}>
            <StaggerItem>
              <div className="bg-white text-primary p-8 rounded-2xl">
                <div className="flex gap-1 text-yellow-500 mb-4">
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                </div>
                <h4 className="font-bold text-xl mb-3">&quot;Professional and Detail-Oriented&quot;</h4>
                <p className="text-secondary-text leading-relaxed">
                  &quot;Professionalism and attention to detail have been invaluable. They ensure all compliance and corporate governance matters are handled smoothly.&quot;
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-white text-primary p-8 rounded-2xl">
                <div className="flex gap-1 text-yellow-500 mb-4">
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                  <span className="material-symbols-outlined fill-current text-sm">star</span>
                </div>
                <h4 className="font-bold text-xl mb-3">&quot;Startup Valuation Expertise&quot;</h4>
                <p className="text-secondary-text leading-relaxed">
                  &quot;Contacted them for startup valuation and received a perfect financial solution to present to investors. Highly recommended for founders!&quot;
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-background-light">
        <div className="max-w-[1200px] mx-auto px-6">
          <SlideUp>
            <div className="bg-white rounded-[24px] border border-border-gray shadow-sm overflow-hidden flex flex-col md:flex-row">
              <div className="p-12 md:w-1/2 flex flex-col justify-center border-b md:border-b-0 md:border-r border-border-gray">
                <h2 className="text-3xl font-bold text-primary mb-2">Get in Touch</h2>
                <p className="text-secondary-text mb-8">Reach out to us to secure your business&apos;s financial health.</p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/5 text-primary p-3 rounded-full">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <p className="font-bold text-primary">Phone</p>
                      <p className="text-secondary-text">099537 90920</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/5 text-primary p-3 rounded-full">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <p className="font-bold text-primary">Location</p>
                      <p className="text-secondary-text leading-relaxed">
                        Number 4, 5A<br />
                        Opposite Tihar Prison Complex<br />
                        C4G Block C4H<br />
                        Janakpuri, New Delhi 110058
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-12 md:w-1/2 flex flex-col items-center justify-center bg-primary/5 text-center">
                <span className="material-symbols-outlined text-6xl text-primary mb-6">event_available</span>
                <h3 className="text-2xl font-bold text-primary mb-4">Ready to get started?</h3>
                <p className="text-secondary-text mb-8">Book an appointment with us to discuss your accounting and compliance needs.</p>
                <Link href="/contact" className="bg-primary text-white font-bold py-4 px-8 rounded-full hover:opacity-90 transition-opacity shadow-lg">
                  Book Appointment
                </Link>
              </div>
            </div>
          </SlideUp>
        </div>
      </section>
    </main>
  );
}
