"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/auth";

export function Header() {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { href: "/products", label: "Browse Products" },
    { href: "/products/category/t-shirts", label: "T-Shirts" },
    { href: "/products/category/shirts", label: "Shirts" },
    { href: "/products/category/jeans", label: "Jeans" },
    { href: "/products/category/trousers", label: "Trousers" },
    { href: "/products/category/jackets", label: "Jackets" },
    { href: "/products/category/dresses", label: "Dresses" },
  ];

  return (
    <>
      {/* Utility Bar - Nike Style */}
      <div className="bg-soft-cloud text-ink text-caption-sm h-9 flex items-center justify-end px-4 md:px-6 lg:px-8 hidden md:block" role="banner" aria-label="Utility navigation">
        <div className="flex items-center gap-6 font-medium">
          <Link href="/stores" className="hover:text-ink transition-colors">Find a Store</Link>
          <Link href="/help" className="hover:text-ink transition-colors">Help</Link>
          <Link href="/auth/signup" className="hover:text-ink transition-colors">Join Us</Link>
          <Link href="/auth/login" className="hover:text-ink transition-colors">Sign In</Link>
        </div>
      </div>

      {/* Primary Navigation - Nike Style */}
      <header className="sticky top-0 z-50 bg-canvas border-b border-hairline sticky-bar-shadow" role="banner">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0" aria-label="YourFit Home">
              <svg className="w-8 h-8 text-ink" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-display text-xl md:text-2xl font-medium text-ink">YourFit</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 md:gap-2 flex-1 justify-center">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-body-strong text-mute hover:text-ink transition-colors px-3 py-2 relative after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-ink after:transition-all hover:after:w-full hover:after:left-0"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Cluster: Search + User Actions */}
            <div className="flex items-center gap-3 md:gap-4 flex-shrink-0">
              {/* Search Pill - Nike Style */}
              <div className="hidden lg:block relative">
                <form action="/products" method="GET">
                  <input
                    type="search"
                    name="search"
                    placeholder="Search products..."
                    className="search-pill pr-10 pl-4 text-caption-md"
                    aria-label="Search products"
                  />
                  <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-mute hover:text-ink transition-colors" aria-label="Search">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </form>
              </div>

              {/* Mobile Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="lg:hidden btn-icon-circular"
                aria-label="Search"
                aria-expanded={searchOpen}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Auth/User Actions */}
              <div className="hidden md:flex items-center gap-2">
                {user ? (
                  <div>
                    <Link href="/saved" className="btn-icon-circular" aria-label="Saved items">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </Link>
                    <Link href="/dashboard" className="btn-icon-circular" aria-label="Dashboard">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                      </svg>
                    </Link>
                    <Link href="/profile/measurements" className="btn-primary text-button-sm py-2 px-4 h-10">
                      My Fit
                    </Link>
                  </div>
                ) : (
                  <div>
                    <Link href="/auth/login" className="text-body-strong text-mute hover:text-ink transition-colors px-3 py-2">
                      Sign In
                    </Link>
                    <Link href="/auth/signup" className="btn-primary text-button-sm py-2 px-4 h-10">
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden btn-icon-circular"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-canvas lg:hidden" role="dialog" aria-label="Search">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between mb-6">
              <form action="/products" method="GET" className="flex-1">
                <input
                  type="search"
                  name="search"
                  placeholder="Search products..."
                  className="search-pill w-full"
                  autoFocus
                  aria-label="Search products"
                />
              </form>
              <button
                onClick={() => setSearchOpen(false)}
                className="btn-icon-circular ml-4"
                aria-label="Close search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-label="Navigation menu">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-ink/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          {/* Drawer */}
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-canvas shadow-xl transform transition-transform duration-300 ease-out translate-x-0">
            <div className="flex items-center justify-between h-16 px-4 border-b border-hairline">
              <Link href="/" className="flex items-center gap-2" aria-label="YourFit Home">
                <svg className="w-8 h-8 text-ink" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="font-display text-xl font-medium text-ink">YourFit</span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="btn-icon-circular"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="p-4 space-y-1" aria-label="Mobile navigation">
              <div className="pt-4 pb-6 border-b border-hairline">
                {user ? (
                  <div className="flex items-center gap-3 px-2 py-2">
                    <div className="w-10 h-10 rounded-full bg-soft-cloud flex items-center justify-center text-ink font-medium">
                      {user.name?.charAt(0) || user.email?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-ink truncate">{user.name || user.email}</p>
                      <p className="text-caption-sm text-mute truncate">{user.email}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link href="/auth/login" className="text-body-strong text-mute hover:text-ink px-2 py-3">Sign In</Link>
                    <Link href="/auth/signup" className="btn-primary w-full">Get Started</Link>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-2 py-3 text-body-strong text-mute hover:text-ink hover:bg-soft-cloud rounded-none transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {user && (
                <div className="pt-6 border-t border-hairline space-y-1">
                  <Link href="/profile/measurements" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-3 text-body-strong text-mute hover:text-ink hover:bg-soft-cloud">
                    My Measurements
                  </Link>
                  <Link href="/profile/preferences" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-3 text-body-strong text-mute hover:text-ink hover:bg-soft-cloud">
                    Fit Preferences
                  </Link>
                  <Link href="/saved" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-3 text-body-strong text-mute hover:text-ink hover:bg-soft-cloud">
                    Saved Items
                  </Link>
                  <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-3 text-body-strong text-mute hover:text-ink hover:bg-soft-cloud">
                    Dashboard
                  </Link>
                  <Link href="/auth/logout" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-3 text-body-strong text-error hover:bg-error-light">
                    Sign Out
                  </Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}