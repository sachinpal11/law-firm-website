import SlideUp from '@/components/animations/SlideUp';
import FadeIn from '@/components/animations/FadeIn';
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer';

export default function AboutUs() {
  return (
    <main className="max-w-[1120px] mx-auto px-6 py-8">
      {/* Breadcrumb & Header */}
      <section className="mb-16 mt-8">
        <FadeIn>
          <nav className="flex items-center gap-2 mb-6">
            <span className="text-secondary-text text-sm font-medium">Home</span>
            <span className="material-symbols-outlined text-sm text-secondary-text">chevron_right</span>
            <span className="text-primary text-sm font-semibold">About Us</span>
          </nav>
        </FadeIn>
        <SlideUp delay={0.1}>
          <div className="max-w-2xl">
            <h1 className="text-primary text-5xl font-black leading-tight tracking-[-0.033em] mb-4">About Dinesh Valecha &amp; Associates</h1>
            <p className="text-secondary-text text-lg font-normal leading-relaxed">
              A legacy of financial excellence, built on precision and professional integrity. For years, we have been the vanguard of compliance and accounting for our clients.
            </p>
          </div>
        </SlideUp>
      </section>

      {/* Our Story Section */}
      <section className="grid md:grid-cols-2 gap-12 items-center mb-24">
        <FadeIn>
          <div className="relative group">
            <div className="absolute -inset-2 bg-primary/5 rounded-xl transition-all group-hover:inset-0"></div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-2xl relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Modern accounting office interior" className="w-full h-full object-cover" data-alt="Modern minimalist large windows office interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTEDrYDaoAOx5Ot7QY0z8HWhJo1klX-ooA1VJBXvnImEg_A0GkmwxrYvIoikqjOwbWt3dN9FZvst_wlspst2NHoO0_5C4Jp1AzbKPAG7_QyUBReXWZXPkwSdWnZr1qfUl5M7zwf-MIzuWawA_6lWi16Sb01QYUyjx5DdGVP3J26iF2qfxm2Jz7rHq_S_TU_7uJwRo-eATDVPbI_pztEjvKfTxo2b9k7pRBvIa8cGPV6cnefL6ibb4NnyaJ9Ae23JID-v0DOBJ0Fn-v"/>
            </div>
          </div>
        </FadeIn>
        <SlideUp delay={0.2}>
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-bold text-primary">Our Story</h2>
            <div className="space-y-4 text-secondary-text leading-relaxed">
              <p>
                Founded on the principles of unwavering financial advocacy, Dinesh Valecha &amp; Associates has evolved into a premier Chartered Accountant firm. Our history is defined by a commitment to accuracy and a relentless pursuit of business growth for our clients.
              </p>
              <p>
                What began as a small collective of ambitious financial experts has grown into a multi-disciplinary powerhouse in New Delhi. We believe that accounting is more than just ledgers; it&rsquo;s about securing the structure and prosperity of the companies we serve.
              </p>
              <p>
                Today, Dinesh Valecha &amp; Associates stands as a beacon of reliability in a complex regulatory landscape, offering sophisticated tax and compliance solutions tailored to each client&rsquo;s unique journey.
              </p>
            </div>
          </div>
        </SlideUp>
      </section>

      {/* Mission & Values */}
      <section className="mb-24">
        <SlideUp>
          <h2 className="text-primary text-3xl font-bold leading-tight mb-12 text-center">Mission &amp; Values</h2>
        </SlideUp>
        <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerChildren={0.15}>
          <StaggerItem>
            <div className="p-8 rounded-xl bg-white border border-border-gray hover:shadow-lg transition-all text-center h-full">
              <div className="size-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">verified_user</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary">Integrity</h3>
              <p className="text-secondary-text text-sm leading-relaxed">
                Honesty is our cornerstone. We operate with radical transparency, ensuring our clients&#39; finances are handled perfectly.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="p-8 rounded-xl bg-white border border-border-gray hover:shadow-lg transition-all text-center h-full">
              <div className="size-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">calculate</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary">Precision</h3>
              <p className="text-secondary-text text-sm leading-relaxed">
                We don&rsquo;t just file reports; we optimize them. Our team is dedicated to continuous learning and achieving peak financial performance.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="p-8 rounded-xl bg-white border border-border-gray hover:shadow-lg transition-all text-center h-full">
              <div className="size-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">diversity_3</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary">Client-First</h3>
              <p className="text-secondary-text text-sm leading-relaxed">
                Your growth is our success. We tailor our accounting strategies to align with your specific personal or business objectives.
              </p>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* Leadership Quote */}
      <FadeIn>
        <section className="mb-24 py-16 px-8 rounded-xl bg-primary text-white flex flex-col items-center text-center">
          <span className="material-symbols-outlined text-6xl opacity-20 mb-6">format_quote</span>
          <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed max-w-4xl mb-10 italic">
            &quot;Our philosophy is simple: compliance should be accessible, seamless, and grounded in truth. We don&rsquo;t just manage books; we champion our clients&#39; growth until the very end.&quot;
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="size-16 rounded-full overflow-hidden border-2 border-white/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Founding Partner Portrait" className="w-full h-full object-cover" data-alt="Professional portrait of founder" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBfRP616nW8-C7ul7hGlozBMc5dkOyyr3_3tMlyVRB6MLadsDanGIQ9N7L9ZjGoZE69rcP5JaGIzz05p7jh_7OwbsQjt3-3r9KYPvUWqnB1Weduk8YMiTG3EWDgot4KdqUvO7VuNALFq_gFyqv9Ks0hhSSbgdfdc04320l7YhfBnArEuT3SNCSDhIcMAEq-AaBjIPOamn6noXloSjbWrY9xozbzyttv39zANk2zWWnLAMJJiq736G-V32t1h-rRW57uSGeDK0RpMby"/>
            </div>
            <div className="text-left">
              <p className="text-lg font-bold text-white">Dinesh Valecha</p>
              <p className="text-sm text-gray-300 uppercase tracking-widest">Chartered Accountant</p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Stats Bar */}
      <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16" staggerChildren={0.1}>
        <StaggerItem>
          <div className="bg-background-light border border-border-gray p-8 rounded-xl flex flex-col items-center justify-center gap-2">
            <p className="text-4xl font-black text-primary">5.0</p>
            <p className="text-sm font-medium text-secondary-text uppercase">Google Rating</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="bg-background-light border border-border-gray p-8 rounded-xl flex flex-col items-center justify-center gap-2">
            <p className="text-4xl font-black text-primary">980+</p>
            <p className="text-sm font-medium text-secondary-text uppercase">Filings</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="bg-background-light border border-border-gray p-8 rounded-xl flex flex-col items-center justify-center gap-2">
            <p className="text-4xl font-black text-primary">15+</p>
            <p className="text-sm font-medium text-secondary-text uppercase">Years</p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="bg-background-light border border-border-gray p-8 rounded-xl flex flex-col items-center justify-center gap-2">
            <p className="text-4xl font-black text-primary">500+</p>
            <p className="text-sm font-medium text-secondary-text uppercase">Clients</p>
          </div>
        </StaggerItem>
      </StaggerContainer>
    </main>
  );
}
