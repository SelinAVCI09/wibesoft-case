import Link from 'next/link';
import Image from 'next/image';
import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto bg-white">
      {/* Newsletter (Floating Box) */}
      <div className="max-w-7xl mx-auto px-4 relative z-10 -mb-20">
        <div className="bg-black rounded-[20px] p-8 md:p-10 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
          <h2 className="text-white font-bold text-3xl md:text-[40px] md:w-[551px] md:h-[94px] max-w-sm md:max-w-none leading-tight md:leading-[45px]">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <div className="flex flex-col gap-3 w-full md:max-w-sm">
            <div className="bg-white rounded-full px-4 py-3 flex items-center gap-3">
              <Mail className="w-5 h-5 text-black/40" />
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent outline-none w-full text-black placeholder:text-black/40"
              />
            </div>
            <button className="bg-white text-black font-medium rounded-full px-4 py-3 w-full hover:bg-gray-100 transition-colors">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="bg-[#F0F0F0] pt-36 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Top Section: Brand + Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-12">
            
            {/* Brand & Socials */}
            <div className="lg:col-span-2">
              <Link href="/" className="text-3xl font-bold tracking-tighter text-black block mb-4">
                SHOP.CO
              </Link>
              <p className="text-black/60 text-sm leading-relaxed mb-6 max-w-sm">
                We have clothes that suits your style and which you&apos;re proud to wear. From women to men.
              </p>
              <div className="flex items-center gap-3">
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors">
                  <TwitterIcon className="w-5 h-5 fill-current" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors">
                  <FacebookIcon className="w-5 h-5 fill-current" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors">
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors">
                  <GithubIcon className="w-5 h-5 fill-current" />
                </a>
              </div>
            </div>

            {/* Links Columns Container (Mobile: 2 cols, Desktop: 4 cols) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:col-span-4 w-full">
              <div>
                <h3 className="font-bold text-black tracking-widest uppercase mb-4 md:mb-6">Company</h3>
                <div className="flex flex-col gap-3 md:gap-4">
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">About</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Features</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Works</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Career</Link>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-black tracking-widest uppercase mb-4 md:mb-6">Help</h3>
                <div className="flex flex-col gap-3 md:gap-4">
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Customer Support</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Delivery Details</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Terms & Conditions</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Privacy Policy</Link>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-black tracking-widest uppercase mb-4 md:mb-6">FAQ</h3>
                <div className="flex flex-col gap-3 md:gap-4">
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Account</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Manage Deliveries</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Orders</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Payments</Link>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-black tracking-widest uppercase mb-4 md:mb-6">Resources</h3>
                <div className="flex flex-col gap-3 md:gap-4">
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Free eBooks</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Development Tutorial</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">How to - Blog</Link>
                  <Link href="#" className="text-black/60 hover:text-black transition-colors">Youtube Playlist</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-black/10">
            <p className="text-black/60 text-sm text-center md:text-left">
              Shop.co © 2000-2023, All Rights Reserved
            </p>
            
            {/* Payment Methods */}
            <div className="flex items-center gap-2">
              <Image src="/assets/images/visa.png" alt="Visa" width={46} height={30} className="w-[46px] h-[30px] bg-white border border-black/10 rounded-[5px] shadow-sm object-cover" />
              <Image src="/assets/images/mastercard.png" alt="Mastercard" width={46} height={30} className="w-[46px] h-[30px] bg-white border border-black/10 rounded-[5px] shadow-sm object-cover" />
              <Image src="/assets/images/paypal.png" alt="PayPal" width={46} height={30} className="w-[46px] h-[30px] bg-white border border-black/10 rounded-[5px] shadow-sm object-cover" />
              <Image src="/assets/images/apple-pay.png" alt="Apple Pay" width={46} height={30} className="w-[46px] h-[30px] bg-white border border-black/10 rounded-[5px] shadow-sm object-cover" />
              <Image src="/assets/images/googlepay.png" alt="Google Pay" width={46} height={30} className="w-[46px] h-[30px] bg-white border border-black/10 rounded-[5px] shadow-sm object-cover" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Özel SVG Sosyal Medya İkonları Bileşenleri
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);