"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();

    if (email) {
      // Redirect to Linktree with the email as a query parameter
      const subscribeUrl = `https://linktr.ee/cdsspace?subscribe&email=${encodeURIComponent(
        email
      )}`;
      window.location.href = subscribeUrl;
    }
  };

  return (
    <footer className="bg-[#020839] text-white md:py-20 pt-20 pb-3 relative">
      {/* Logo and Subscription */}

      <div className="mb-10 flex flex-col md:flex-row justify-between items-start gap-10 md:gap-0 md:px-20 px-7">
        <div className="flex items-center">
          <Link href="/Home">
            <Image 
            src="/cds-logo.svg" 
            alt="CDS Logo" 
            width={90} 
            height={40} 
            />
          </Link>
        </div>

        {/* Contact Info */}
        <div className="mt-6 md:mt-0 md:pr-35 text-left">
          <p className="text-white font-semibold mb-2 md:w-xs">
            We collaborate with forward thinking brands and people, let’s talk.
          </p>
          <a href="mailto:contact.cdsspace@gmail.com">
            <p className="text-sm mb-1">contact.cdsspace@gmail.com</p>
          </a>
          <p className="text-sm ">+234-81-028-27049</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-0 md:px-20 px-7">
        
          <div className="max-w-[50%] ">
            <p className="font-semibold mb-2">Stay in touch</p>
            <p className="text-xs mb-3 md:w-xs">
              Join our mailing list to stay in touch with our newest feature
              releases, and tips about branding
            </p>
            <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Email Address"
                className="bg-transparent border-b border-gray-400 text-sm py-1 focus:outline-none placeholder-gray-400"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
              <button
                type="submit"
                className="bg-white text-[#020839] text-sm font-semibold py-1 px-4 w-fit rounded"
              >
                Subscribe
              </button>
            </form>
          </div>
        
        {/* Social + Initiatives */}
        <div className="flex gap-10 md:gap-20">
          {/* Menu Links */} 
          <div className="text-left">
            <p className="text-white font-semibold mb-2">MENU</p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/Works">Work</Link>
              </li>
              <li>
                <Link href="/About">About</Link>
              </li>
              <li>
                <Link href="/Career">Career</Link>
              </li>
              <li>
                <Link href="/Contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="text-left">
            <p className="text-white font-semibold mb-2">SOCIALS</p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="https://www.instagram.com/cdsspace">Instagram</Link>
              </li>
              <li>
                <Link href="https://web.facebook.com/cdsspace">Facebook</Link>
              </li>
              <li>
                <Link href="https://www.tiktok.com/@cdsspace_">TikTok</Link>
              </li>
              <li>
                <Link href="https://twitter.com/cdsspace_">X</Link>
              </li>
              <li>
                <Link href="https://linktr.ee/cdsspace">LinkedIn</Link>
              </li>
            </ul>
          </div>

          <div className="text-left ">
            <p className="text-white font-semibold mb-2">Initiatives</p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="#">Prime Nuptials</Link>
              </li>
              <li>
                <Link href="#">CDS Space Campus Network</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <hr className="border-gray-700 mt-10" />
      <div className="w-full px-1">
        <div className=" mx-auto pt-4 md:text-sm text-xs flex flex-col md:flex-row justify-between items-start md:items-center md:px-20 px-7">
          <p className="whitespace-nowrap">© {new Date().getFullYear()} CDS Space | Branding Agency. All rights reserved</p>
          <div className="flex flex-col md:flex-row md:gap-4 mt-2 md:mt-0 ">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* <div className="mt-10 border-t border-gray-700 w-full px-7 md:hidden">
        <div className="pt-4 md:text-sm text-xs  space-y-4">
          <p> <Link href="#">Privacy Policy</Link></p>
          <p> <Link href="#">Terms of Service</Link></p>
          <p>© {new Date().getFullYear()} CDS Space | Branding Agency.</p>
        </div>
      </div> */}
    </footer>
  );
}
