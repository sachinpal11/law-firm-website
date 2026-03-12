import Link from 'next/link';
import FadeIn from './animations/FadeIn';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-12">
          <FadeIn className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-3xl">account_balance</span>
              <span className="text-xl font-bold tracking-tight">Dinesh Valecha & Associates</span>
            </div>
            <p className="text-secondary-text max-w-sm">
              Professional accounting, GST, taxation, and compliance services for startups, businesses, and individuals.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-secondary-text">
              <li><Link href="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/practice-areas" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/our-attorneys" className="hover:text-white transition-colors">Our Team</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </FadeIn>

          <FadeIn delay={0.4}>
            <h4 className="font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-secondary-text text-sm">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">location_on</span>
                Number 4, 5A, Janakpuri, New Delhi
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">call</span>
                099537 90920
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">mail</span>
                contact@dineshvalecha.com
              </li>
            </ul>
          </FadeIn>
        </div>
        
        <FadeIn delay={0.6} className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-secondary-text">
          <p>© 2024 Dinesh Valecha & Associates. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
