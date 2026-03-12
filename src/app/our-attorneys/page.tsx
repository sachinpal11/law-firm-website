import SlideUp from '@/components/animations/SlideUp';
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer';
import FadeIn from '@/components/animations/FadeIn';

export default function OurAttorneys() {
  return (
    <main className="flex flex-col flex-1 max-w-7xl mx-auto w-full px-6 md:px-20 py-12">
      {/* Hero Section */}
      <SlideUp>
        <section className="flex flex-col gap-6 mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary w-fit">
            <span className="material-symbols-outlined text-sm">verified</span>
            <span className="text-xs font-bold uppercase tracking-widest">Expert Counsel</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tight text-primary">
            Meet Our Legal Experts
          </h1>
          <p className="text-lg md:text-xl text-secondary-text leading-relaxed font-medium">
            Our team of world-class attorneys brings decades of collective experience and a proven track record of success in complex litigation, high-stakes corporate law, and intellectual property.
          </p>
        </section>
      </SlideUp>

      {/* Team Grid */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20" staggerChildren={0.1}>
        {/* Attorney Card 1 */}
        <StaggerItem>
          <div className="group relative flex flex-col gap-5 overflow-hidden rounded-xl bg-white border border-border-gray transition-all hover:shadow-2xl hover:-translate-y-1">
            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 transition-opacity opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 z-10 backdrop-blur-sm">
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">mail</span>
                </a>
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">link</span>
                </a>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Professional headshot of male senior partner in dark suit" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIdWruVqcpfP1eSVjf2Oox7iO3KjJXp0Be5EVWOH7oZbkV-stKBARcCORKu54wjvHQzbBXumzapkfYfMnp7GfRPhNu4sCxsCjk6tfBzcaCCqddCAmyskv3tELBLLmeN-ZhVOqPPe0Dm-BZl3cBcKqiht9rHdFnR8uLUJN05KqRydiIQrgQlhL63XoA-Yfg-I8KkGYX-UP0edupnTs7z-dfgAWuvvWArLl4sani3UKlmqaPvVv6gYW2kzeIkE-vjMn10CyZzerLQCt7" alt="Alexander Vance"/>
            </div>
            <div className="p-6 flex flex-col gap-1">
              <h3 className="text-xl font-bold text-primary leading-tight">Alexander Vance</h3>
              <p className="text-primary font-bold text-sm tracking-wide uppercase">Senior Partner</p>
              <div className="flex items-center gap-2 mt-2 text-secondary-text text-sm">
                <span className="material-symbols-outlined text-base">business_center</span>
                <span>Corporate Law &amp; M&amp;A</span>
              </div>
            </div>
          </div>
        </StaggerItem>

        {/* Attorney Card 2 */}
        <StaggerItem>
          <div className="group relative flex flex-col gap-5 overflow-hidden rounded-xl bg-white border border-border-gray transition-all hover:shadow-2xl hover:-translate-y-1">
            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 transition-opacity opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 z-10 backdrop-blur-sm">
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">mail</span>
                </a>
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">link</span>
                </a>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Professional headshot of female managing partner in business attire" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDaLlPBvusj7LTOFNdlwvojnWyrtP0PX-jaTxngWsUJkDWjuNmhNSbQC316qW65w4YZClR3InAQCSYkTHWaxsAJLacFX1PP1TDKefiOYLuVWnXc36FUKd5DRexbRRbXlNVP7rHbmpsYQBZSa9Dupt2S2niLX7SPxAnT9V1uaY_LoBIolhbX5cuvwkBrXgnZwf5MYC__Kf8viyxRMFQw2MvqFB2ZO9EKupfGsTeUKcBG47wOO0-NV0SKcvscz6foNnzMOgpRw8nYOoZ" alt="Elena Rodriguez"/>
            </div>
            <div className="p-6 flex flex-col gap-1">
              <h3 className="text-xl font-bold text-primary leading-tight">Elena Rodriguez</h3>
              <p className="text-primary font-bold text-sm tracking-wide uppercase">Managing Partner</p>
              <div className="flex items-center gap-2 mt-2 text-secondary-text text-sm">
                <span className="material-symbols-outlined text-base">copyright</span>
                <span>Intellectual Property</span>
              </div>
            </div>
          </div>
        </StaggerItem>

        {/* Attorney Card 3 */}
        <StaggerItem>
          <div className="group relative flex flex-col gap-5 overflow-hidden rounded-xl bg-white border border-border-gray transition-all hover:shadow-2xl hover:-translate-y-1">
            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 transition-opacity opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 z-10 backdrop-blur-sm">
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">mail</span>
                </a>
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">link</span>
                </a>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Professional headshot of male junior partner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR-Z9ZPpR8otIaZE6Xo5deLbZH6xOf041_V2HCRmsQ-JMbCNKSfLh79MhYqyW7hjx6xNHZJG5pxrpzG7HgOjXtl-QtjUN-8k4DYBk6GcUUCyY2XkCjJB-zpJMozk62oPmLXdpZYU1szj2Gu7T7yCDmIU5wbkMORkls3z6JcOVP9CEs_VGXtH_uM43DOmy4e7Em6Za9hO4DlkAaDPqYYfLVFzdZPAvNvBcHvDPLcr2eWXeZxN_d42Dv5ebpG3dA2NdXHxWo--o_kPTL" alt="Marcus Thorne"/>
            </div>
            <div className="p-6 flex flex-col gap-1">
              <h3 className="text-xl font-bold text-primary leading-tight">Marcus Thorne</h3>
              <p className="text-primary font-bold text-sm tracking-wide uppercase">Junior Partner</p>
              <div className="flex items-center gap-2 mt-2 text-secondary-text text-sm">
                <span className="material-symbols-outlined text-base">shield</span>
                <span>Criminal Defense</span>
              </div>
            </div>
          </div>
        </StaggerItem>

        {/* Attorney Card 4 */}
        <StaggerItem>
          <div className="group relative flex flex-col gap-5 overflow-hidden rounded-xl bg-white border border-border-gray transition-all hover:shadow-2xl hover:-translate-y-1">
            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 transition-opacity opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 z-10 backdrop-blur-sm">
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">mail</span>
                </a>
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">link</span>
                </a>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Professional headshot of female senior associate" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLpuptHNhTUtFEVU2GSc1kA9wJIAKGwjwxUgTGfEvHGpt_5Bu1eg3Eh1gx8rnYO_fL3_K0chJ5ReYOVNzMFmnZ47aTC1cA93f5YFNOcFkEvyUNp9b4KT407r9KypIRjhuUO6RaSLfQN9tT5_3VZG_eQBSEVaPF-z-9-VgR0_fo0GwVjJjC354MdARinPHxR4AIsGc0Tc730i6dQJHBAOabOCb8BHqKuqtFppbejjVXxY9vkxKTJpLquB5cYt54dgvuc803ai1T8WRU" alt="Sarah Jenkins"/>
            </div>
            <div className="p-6 flex flex-col gap-1">
              <h3 className="text-xl font-bold text-primary leading-tight">Sarah Jenkins</h3>
              <p className="text-primary font-bold text-sm tracking-wide uppercase">Senior Associate</p>
              <div className="flex items-center gap-2 mt-2 text-secondary-text text-sm">
                <span className="material-symbols-outlined text-base">family_restroom</span>
                <span>Family Law</span>
              </div>
            </div>
          </div>
        </StaggerItem>

        {/* Attorney Card 5 */}
        <StaggerItem>
          <div className="group relative flex flex-col gap-5 overflow-hidden rounded-xl bg-white border border-border-gray transition-all hover:shadow-2xl hover:-translate-y-1">
            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 transition-opacity opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 z-10 backdrop-blur-sm">
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">mail</span>
                </a>
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">link</span>
                </a>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Professional headshot of male counsel" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-_XTYUvWoOpgZ39dgx_vzJysZR0SHR2ZLBPjLAv6bdwP5LjcivMaGJKYbfTol3OIYbIWA7MnHnnlrmFhLLUP13SYXrjfOzxH7S6EfMQpIpauTjb2k3KtR8ahZI0KwHMElZaXnfgFF1g6ieZPwGMrA_7G_RagE3g2WQDr6d28oPOEvAOyRbpqK_NYTggtYhqSnrN1v78x7CwQ6xCP9VVx06ZESTqlRrPbM-c5IlzwC9saEaW6r-_9bZ7Da4pJzw_bV-5AsaE3u2up8" alt="David Chen"/>
            </div>
            <div className="p-6 flex flex-col gap-1">
              <h3 className="text-xl font-bold text-primary leading-tight">David Chen</h3>
              <p className="text-primary font-bold text-sm tracking-wide uppercase">Counsel</p>
              <div className="flex items-center gap-2 mt-2 text-secondary-text text-sm">
                <span className="material-symbols-outlined text-base">apartment</span>
                <span>Real Estate &amp; Development</span>
              </div>
            </div>
          </div>
        </StaggerItem>

        {/* Attorney Card 6 */}
        <StaggerItem>
          <div className="group relative flex flex-col gap-5 overflow-hidden rounded-xl bg-white border border-border-gray transition-all hover:shadow-2xl hover:-translate-y-1">
            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 transition-opacity opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 z-10 backdrop-blur-sm">
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">mail</span>
                </a>
                <a className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform" href="#">
                  <span className="material-symbols-outlined">link</span>
                </a>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Professional headshot of female senior associate" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_t88Sk1MKXxoJhdvQOUEnAREvW8IHVh3PVL2AGQXpP83ubIzpF-JDXOJH4wwQeAa8vLXRgyt7VR7VPIZv44FC79ZQixE5pWcYNAfotW5v6hCWcUiNhOrRwhIV43ZRt9J9KpATk6exNEpYgF5BG1Eyk50kh3ycawL8WEbnIylibdLfEMPh6gV-2bCoQk6ZLfhENp831yOaPX95eUphjZRzQfU40iQQIMEbmk1dzwsYl4nJeRl_BG88H-xJgEed5pY7Fr74bhtrFje1" alt="Sophia Moretti"/>
            </div>
            <div className="p-6 flex flex-col gap-1">
              <h3 className="text-xl font-bold text-primary leading-tight">Sophia Moretti</h3>
              <p className="text-primary font-bold text-sm tracking-wide uppercase">Senior Associate</p>
              <div className="flex items-center gap-2 mt-2 text-secondary-text text-sm">
                <span className="material-symbols-outlined text-base">account_balance</span>
                <span>Tax Law &amp; Planning</span>
              </div>
            </div>
          </div>
        </StaggerItem>
      </StaggerContainer>

      {/* Recruitment CTA */}
      <FadeIn>
        <section className="mt-8">
          <div className="relative overflow-hidden rounded-xl bg-primary p-8 md:p-12 text-white shadow-xl">
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="flex flex-col gap-3 max-w-2xl">
                <h2 className="text-3xl font-black tracking-tight">Join Our Distinguished Team</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  We are always looking for aspiring lawyers and experienced professionals to join our firm and make a meaningful impact in the legal landscape.
                </p>
              </div>
              <button className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-full h-14 px-8 bg-white text-primary hover:bg-slate-100 transition-colors text-base font-bold whitespace-nowrap">
                View Openings
              </button>
            </div>
            {/* Abstract Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24 blur-2xl"></div>
          </div>
        </section>
      </FadeIn>
    </main>
  );
}
