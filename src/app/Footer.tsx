import Link from 'next/link';
import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-white mt-20 md:mt-32">
        
        {/* Floating Newsletter Box */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[95%] max-w-7xl bg-black rounded-[20px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="text-white font-black text-3xl md:text-4xl max-w-md leading-tight text-center md:text-left">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <div className="w-full md:max-w-sm flex flex-col gap-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-white rounded-full py-3.5 pl-12 pr-4 outline-none text-black placeholder:text-gray-400" 
              />
            </div>
            <button className="w-full bg-white text-black font-medium py-3.5 rounded-full hover:bg-gray-200 transition-colors">
              Subscribe to Newsletter
            </button>
          </div>
        </div>

      {/* Main Footer Background */}
      <div className="bg-[#F0F0F0] relative z-10 pt-36 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          {/* Top Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-y-10 md:gap-8 mb-12">
            
            {/* Logo & Social */}
            <div className="col-span-2 md:col-span-1 flex flex-col gap-6 md:pr-4">
              <Link href="/" className="font-black text-3xl tracking-tighter text-black">SHOP.CO</Link>
              <p className="text-black/60 text-sm leading-relaxed">
                We have clothes that suits your style and which you&apos;re proud to wear. From women to men.
              </p>
              <div className="flex items-center gap-3">
                <a href="#" className="bg-white border border-black/10 rounded-full p-2.5 hover:bg-black hover:text-white transition-colors text-black"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></a>
                <a href="#" className="bg-white border border-black/10 rounded-full p-2.5 hover:bg-black hover:text-white transition-colors text-black"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg></a>
                <a href="#" className="bg-white border border-black/10 rounded-full p-2.5 hover:bg-black hover:text-white transition-colors text-black"><svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="w-4 h-4"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
                <a href="#" className="bg-white border border-black/10 rounded-full p-2.5 hover:bg-black hover:text-white transition-colors text-black"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></a>
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h3 className="font-bold uppercase text-black tracking-[0.1em] mb-5">COMPANY</h3>
              <ul className="flex flex-col gap-4"><Links /></ul>
            </div>
            <div>
              <h3 className="font-bold uppercase text-black tracking-[0.1em] mb-5">HELP</h3>
              <ul className="flex flex-col gap-4"><Links /></ul>
            </div>
            <div>
              <h3 className="font-bold uppercase text-black tracking-[0.1em] mb-5">FAQ</h3>
              <ul className="flex flex-col gap-4"><Links /></ul>
            </div>
            <div>
              <h3 className="font-bold uppercase text-black tracking-[0.1em] mb-5">RESOURCES</h3>
              <ul className="flex flex-col gap-4"><Links /></ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-black/10">
            <p className="text-black/60 text-sm">
              Shop.co © 2000-2023, All Rights Reserved
            </p>
            <div className="flex items-center gap-2">
              <div className="w-[46px] h-[30px] bg-white border border-[#D1D1D1] rounded-[6px] flex items-center justify-center">
                <VisaIcon />
              </div>
              <div className="w-[46px] h-[30px] bg-white border border-[#D1D1D1] rounded-[6px] flex items-center justify-center">
                <MastercardIcon />
              </div>
              <div className="w-[46px] h-[30px] bg-white border border-[#D1D1D1] rounded-[6px] flex items-center justify-center">
                <PaypalIcon />
              </div>
              <div className="w-[46px] h-[30px] bg-white border border-[#D1D1D1] rounded-[6px] flex items-center justify-center">
                <ApplePayIcon />
              </div>
              <div className="w-[46px] h-[30px] bg-white border border-[#D1D1D1] rounded-[6px] flex items-center justify-center">
                <GooglePayIcon />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

const Links = () => (
  <>
    <li><Link href="#" className="text-black/60 hover:text-black transition-colors">About</Link></li>
    <li><Link href="#" className="text-black/60 hover:text-black transition-colors">Features</Link></li>
    <li><Link href="#" className="text-black/60 hover:text-black transition-colors">Works</Link></li>
    <li><Link href="#" className="text-black/60 hover:text-black transition-colors">Career</Link></li>
  </>
);

const VisaIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-visa" className="w-8">
    <title id="pi-visa">Visa</title>
    <g fill="none">
      <path fill="#142688" d="M35.1 6.2H28.9c-.7 0-1.2.5-1.2 1.1v1.3c0 .6.5 1.1 1.2 1.1h6.2c.7 0 1.2-.5 1.2-1.1V7.3c0-.6-.5-1.1-1.2-1.1zM28.9 15.8h6.2c.7 0 1.2-.5 1.2-1.1V13c0-.6-.5-1.1-1.2-1.1H28.9c-.7 0-1.2.5-1.2 1.1v1.7c0 .6.5 1.1 1.2 1.1zM18.6 6.2H1.2C.5 6.2 0 6.7 0 7.3v1.5c0 .6.5 1.1 1.2 1.1h17.4c.7 0 1.2-.5 1.2-1.1V7.3c0-.6-.5-1.1-1.2-1.1zM1.2 15.8h17.4c.7 0 1.2-.5 1.2-1.1v-1.5c0-.6-.5-1.1-1.2-1.1H1.2c-.7 0-1.2.5-1.2 1.1v1.5c0 .6.5 1.1 1.2 1.1z"/>
    </g>
  </svg>
);

const MastercardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-mastercard" className="w-8">
    <title id="pi-mastercard">Mastercard</title>
    <g fill="none">
      <circle fill="#EB001B" cx="15" cy="12" r="7"/>
      <circle fill="#F79E1B" cx="23" cy="12" r="7"/>
      <path fill="#FF5F00" d="M22 12c0-2.4-1.2-4.5-3-5.7-1.8 1.2-3 3.3-3 5.7s1.2 4.5 3 5.7c1.8-1.2 3-3.3 3-5.7z"/>
    </g>
  </svg>
);

const PaypalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-paypal" className="w-8">
    <title id="pi-paypal">PayPal</title>
    <path fill="#003087" d="M23.1 6.4c-.2-.6-.6-.9-1.2-1-2.8-.5-4.3 1.6-4.3 1.6-2.2-1.8-4.3-1.9-6.3-1.1-1.3.5-2 1.4-2.3 2.3-1.2 4.3.1 7.9.1 7.9 1.4 4.4 5.1 4.4 5.1 0 0 1.3-1.3 1.4-3 .1-1.9-1.1-2.9-1.1-2.9-.1-.1 0-.2.1-.2.1 0 .2.1.2.1 0 0 2.6 1.7 5.2 1.1 2.3-.5 3.1-2.6 3.1-2.6.4-1.8-.1-3.8-.8-5.2z"/>
    <path fill="#009cde" d="M23.7 8.1c-.2-.6-.6-.9-1.2-1-2.8-.5-4.3 1.6-4.3 1.6-2.2-1.8-4.3-1.9-6.3-1.1-1.3.5-2 1.4-2.3 2.3-1.2 4.3.1 7.9.1 7.9 1.4 4.4 5.1 4.4 5.1 0 0 1.3-1.3 1.4-3 .1-1.9-1.1-2.9-1.1-2.9-.1-.1 0-.2.1-.2.1 0 .2.1.2.1 0 0 2.6 1.7 5.2 1.1 2.3-.5 3.1-2.6 3.1-2.6.4-1.8-.1-3.8-.8-5.2z"/>
    <path fill="#002169" d="M24.4 9.8c-.1-.3-.3-.5-.6-.6-.2-.1-.5-.1-.8-.1-1.4 0-2.5.9-3.1 1.7-.3.4-.5.8-.6 1.2-.1.3-.1.6 0 .9.2.6.6.9 1.2 1 2.8.5 4.3-1.6 4.3-1.6.5-1-.1-2.5-.8-3.5z"/>
  </svg>
);

const ApplePayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-apple_pay" className="w-8">
    <title id="pi-apple_pay">Apple Pay</title>
    <path d="M35 0H3C1.343 0 0 1.343 0 3v18c0 1.657 1.343 3 3 3h32c1.657 0 3-1.343 3-3V3c0-1.657-1.343-3-3-3z" fill="#000"/>
    <path d="M21.603 9.085c.49 0 .962-.18 1.414-.522.01-.01.01-.02.02-.03a.5.5 0 00-.7-.73c-.41.31-.812.482-1.224.482-.49 0-.962-.18-1.414-.513a.5.5 0 00-.71.72c.41.31.812.482 1.204.482.49 0 .962-.18 1.414-.522zM22.035 5.89c.49 0 .962-.18 1.414-.513a.5.5 0 00-.71-.72c-.41.31-.812.482-1.224.482-.49 0-.962-.18-1.414-.513a.5.5 0 00-.71.72c.41.31.812.482 1.224.482zM25.99 12.1c0-.61-.41-1.05-.93-1.28-.52-.23-1.23-.4-2.12-.4-.61 0-1.04.1-1.33.2l-.18 4.9h1.9l.17-1.74c.36.16.75.25 1.15.25.7 0 1.04-.23 1.04-.66s-.25-.53-.72-.66c-.48-.12-.99-.23-.99-.58s.23-.45.66-.45c.36 0 .6.09.81.18l.15-1.46zM18.51 10.32c.01-.01.01-.02.02-.03a.5.5 0 00-.7-.73c-.41.31-.812.482-1.224.482-.49 0-.962-.18-1.414-.513a.5.5 0 00-.71.72c.41.31.812.482 1.204.482.49 0 .962-.18 1.414-.522zM18.942 7.12c.49 0 .962-.18 1.414-.513a.5.5 0 00-.71-.72c-.41.31-.812.482-1.224.482-.49 0-.962-.18-1.414-.513a.5.5 0 00-.71.72c.41.31.812.482 1.224.482zM16.857 12.8c-.02 2.3.91 3.4 2.4 3.4.79 0 1.4-.3 1.8-.7l.9 1.1c-.6.5-1.5.8-2.7.8-2.2 0-3.7-1.5-3.7-4.1 0-2.5 1.5-4.1 3.7-4.1s3.7 1.6 3.7 4.1c0 .1 0 .2-.01.3h-5.19zm5.1-1.6c.02-1.1-.5-1.9-1.4-1.9-.8 0-1.3.7-1.5 1.9h2.9z" fill="#fff"/>
  </svg>
);

const GooglePayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-google_pay" className="w-8">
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