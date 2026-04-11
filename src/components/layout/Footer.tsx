import Link from 'next/link';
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
              <div className="bg-white border border-black/10 rounded-[5px] w-[46px] h-[30px] flex items-center justify-center shadow-sm"><VisaIcon /></div>
              <div className="bg-white border border-black/10 rounded-[5px] w-[46px] h-[30px] flex items-center justify-center shadow-sm"><MastercardIcon /></div>
              <div className="bg-white border border-black/10 rounded-[5px] w-[46px] h-[30px] flex items-center justify-center shadow-sm"><PaypalIcon /></div>
              <div className="bg-white border border-black/10 rounded-[5px] w-[46px] h-[30px] flex items-center justify-center shadow-sm"><ApplePayIcon /></div>
              <div className="bg-white border border-black/10 rounded-[5px] w-[46px] h-[30px] flex items-center justify-center shadow-sm"><GooglePayIcon /></div>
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

// Ödeme Yöntemi İkonları
const VisaIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-visa">
    <title id="pi-visa">Visa</title>
    <g fill="none">
      <path fill="#142688" d="M35.1 6.2H28.9c-.7 0-1.2.5-1.2 1.1v1.3c0 .6.5 1.1 1.2 1.1h6.2c.7 0 1.2-.5 1.2-1.1V7.3c0-.6-.5-1.1-1.2-1.1zM28.9 15.8h6.2c.7 0 1.2-.5 1.2-1.1V13c0-.6-.5-1.1-1.2-1.1H28.9c-.7 0-1.2.5-1.2 1.1v1.7c0 .6.5 1.1 1.2 1.1zM18.6 6.2H1.2C.5 6.2 0 6.7 0 7.3v1.5c0 .6.5 1.1 1.2 1.1h17.4c.7 0 1.2-.5 1.2-1.1V7.3c0-.6-.5-1.1-1.2-1.1zM1.2 15.8h17.4c.7 0 1.2-.5 1.2-1.1v-1.5c0-.6-.5-1.1-1.2-1.1H1.2c-.7 0-1.2.5-1.2 1.1v1.5c0 .6.5 1.1 1.2 1.1z"/>
    </g>
  </svg>
);

const MastercardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-mastercard">
    <title id="pi-mastercard">Mastercard</title>
    <g fill="none">
      <circle fill="#EB001B" cx="15" cy="12" r="7"/>
      <circle fill="#F79E1B" cx="23" cy="12" r="7"/>
      <path fill="#FF5F00" d="M22 12c0-2.4-1.2-4.5-3-5.7-1.8 1.2-3 3.3-3 5.7s1.2 4.5 3 5.7c1.8-1.2 3-3.3 3-5.7z"/>
    </g>
  </svg>
);

const PaypalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-paypal">
    <title id="pi-paypal">PayPal</title>
    <path fill="#003087" d="M23.1 6.4c-.2-.6-.6-.9-1.2-1-2.8-.5-4.3 1.6-4.3 1.6-2.2-1.8-4.3-1.9-6.3-1.1-1.3.5-2 1.4-2.3 2.3-1.2 4.3.1 7.9.1 7.9 1.4 4.4 5.1 4.4 5.1 0 0 1.3-1.3 1.4-3 .1-1.9-1.1-2.9-1.1-2.9-.1-.1 0-.2.1-.2.1 0 .2.1.2.1 0 0 2.6 1.7 5.2 1.1 2.3-.5 3.1-2.6 3.1-2.6.4-1.8-.1-3.8-.8-5.2z"/>
    <path fill="#009cde" d="M23.7 8.1c-.2-.6-.6-.9-1.2-1-2.8-.5-4.3 1.6-4.3 1.6-2.2-1.8-4.3-1.9-6.3-1.1-1.3.5-2 1.4-2.3 2.3-1.2 4.3.1 7.9.1 7.9 1.4 4.4 5.1 4.4 5.1 0 0 1.3-1.3 1.4-3 .1-1.9-1.1-2.9-1.1-2.9-.1-.1 0-.2.1-.2.1 0 .2.1.2.1 0 0 2.6 1.7 5.2 1.1 2.3-.5 3.1-2.6 3.1-2.6.4-1.8-.1-3.8-.8-5.2z"/>
    <path fill="#002169" d="M24.4 9.8c-.1-.3-.3-.5-.6-.6-.2-.1-.5-.1-.8-.1-1.4 0-2.5.9-3.1 1.7-.3.4-.5.8-.6 1.2-.1.3-.1.6 0 .9.2.6.6.9 1.2 1 2.8.5 4.3-1.6 4.3-1.6.5-1-.1-2.5-.8-3.5z"/>
  </svg>
);

const ApplePayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-apple_pay">
    <title id="pi-apple_pay">Apple Pay</title>
    <path d="M35 0H3C1.343 0 0 1.343 0 3v18c0 1.657 1.343 3 3 3h32c1.657 0 3-1.343 3-3V3c0-1.657-1.343-3-3-3z" fill="#000"/>
    <path d="M21.603 9.085c.49 0 .962-.18 1.414-.522.01-.01.01-.02.02-.03a.5.5 0 00-.7-.73c-.41.31-.812.482-1.224.482-.49 0-.962-.18-1.414-.513a.5.5 0 00-.71.72c.41.31.812.482 1.204.482.49 0 .962-.18 1.414-.522zM22.035 5.89c.49 0 .962-.18 1.414-.513a.5.5 0 00-.71-.72c-.41.31-.812.482-1.224.482-.49 0-.962-.18-1.414-.513a.5.5 0 00-.71.72c.41.31.812.482 1.224.482zM25.99 12.1c0-.61-.41-1.05-.93-1.28-.52-.23-1.23-.4-2.12-.4-.61 0-1.04.1-1.33.2l-.18 4.9h1.9l.17-1.74c.36.16.75.25 1.15.25.7 0 1.04-.23 1.04-.66s-.25-.53-.72-.66c-.48-.12-.99-.23-.99-.58s.23-.45.66-.45c.36 0 .6.09.81.18l.15-1.46zM18.51 10.32c.01-.01.01-.02.02-.03a.5.5 0 00-.7-.73c-.41.31-.812.482-1.224.482-.49 0-.962-.18-1.414-.513a.5.5 0 00-.71.72c.41.31.812.482 1.204.482.49 0 .962-.18 1.414-.522zM18.942 7.12c.49 0 .962-.18 1.414-.513a.5.5 0 00-.71-.72c-.41.31-.812.482-1.224.482-.49 0-.962-.18-1.414-.513a.5.5 0 00-.71.72c.41.31.812.482 1.224.482zM16.857 12.8c-.02 2.3.91 3.4 2.4 3.4.79 0 1.4-.3 1.8-.7l.9 1.1c-.6.5-1.5.8-2.7.8-2.2 0-3.7-1.5-3.7-4.1 0-2.5 1.5-4.1 3.7-4.1s3.7 1.6 3.7 4.1c0 .1 0 .2-.01.3h-5.19zm5.1-1.6c.02-1.1-.5-1.9-1.4-1.9-.8 0-1.3.7-1.5 1.9h2.9z" fill="#fff"/>
  </svg>
);

const GooglePayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-google_pay">
    <title id="pi-google_pay">Google Pay</title>
    <path d="M35 0H3C1.343 0 0 1.343 0 3v18c0 1.657 1.343 3 3 3h32c1.657 0 3-1.343 3-3V3c0-1.657-1.343-3-3-3z" fill="#fff"/>
    <path d="M14.1 8.4h2.9v2h-2.9z" fill="#4285F4"/>
    <path d="M15.5 6.1c1.8 0 3.3 1.5 3.3 3.3s-1.5 3.3-3.3 3.3-3.3-1.5-3.3-3.3c0-1.8 1.5-3.3 3.3-3.3zm0 5.4c1.2 0 2.1-.9 2.1-2.1s-.9-2.1-2.1-2.1-2.1.9-2.1 2.1c.1 1.2 1 2.1 2.1 2.1z" fill="#4285F4"/>
    <path d="M15.5 7.5c.7 0 1.3.6 1.3 1.3s-.6 1.3-1.3 1.3-1.3-.6-1.3-1.3c0-.7.6-1.3 1.3-1.3z" fill="#fff"/>
    <path d="M25.9 6.2c-1.1-1.1-2.7-1.8-4.4-1.8-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2c1.7 0 3.2-.6 4.3-1.7l-1.3-1.3c-.8.8-1.9 1.3-3 1.3-2.3 0-4.1-1.8-4.1-4.1s1.8-4.1 4.1-4.1c1.2 0 2.2.5 2.9 1.2l1.4-1.3z" fill="#EA4335"/>
    <path d="M32.3 10.6v-1c0-1.1-.9-2-2-2h-1.2v6.2h1.2c1.1 0 2-.9 2-2v-1.2h-1.2v.7h-1.1v-2.9h1.1v.7h1.2z" fill="#4285F4"/>
    <path d="M6.1 10.6l1.8-2.9-1.7-2.9h1.4l1 1.8 1-1.8h1.4l-1.7 2.9 1.8 2.9h-1.4l-1.1-2-1.1 2H6.1z" fill="#4285F4"/>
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