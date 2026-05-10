"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useAuth } from "../contexts/AuthContext";

export default function Header({ variant = "default" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const auth = useAuth() || { user: null, logout: () => {} };
  const { user, logout } = auth;

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = variant === "transparent" && !scrolled;

  // Professional navbar: dark semi‑transparent on hero, white solid when scrolled
  const headerClasses = isTransparent
    ? "fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md shadow-sm transition-all duration-300"
    : "fixed top-0 left-0 w-full z-50 bg-white shadow-md transition-all duration-300";

  const textColor = isTransparent ? "text-white" : "text-gray-900";
  const linkHover = isTransparent ? "hover:text-blue-200" : "hover:text-primary-600";

  const loginButtonClasses = isTransparent
    ? "bg-white/20 text-white hover:bg-white/30 border border-white/50"
    : "bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-200";

  const getStartedClasses = isTransparent
    ? "bg-primary-500 text-white hover:bg-primary-600 shadow-md"
    : "bg-primary-600 text-white hover:bg-primary-700";

  const getNavigation = () => {
    const defaultNav = [
      { name: "Home", href: "/" },
      { name: "Features", href: "/#features" },
      { name: "Testimonials", href: "/#testimonials" },
      { name: "Contact", href: "/#contact" },
      { name: "Documents", href: "/#documents" },
    ];
    if (user) {
      return [
        ...defaultNav,
        { name: "Dashboard", href: `/dashboard/${user.type}` },
      ];
    }
    return defaultNav;
  };

  const navigation = getNavigation();

  return (
    <header className={headerClasses}>
      <nav className="flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link
            href={user ? `/dashboard/${user.type}` : "/"}
            className={`text-2xl sm:text-3xl font-bold tracking-tight ${textColor} hover:opacity-80 transition drop-shadow-sm`}
          >
            BioMarin
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 ${textColor}`}
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-12 xl:gap-x-16">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-base font-semibold leading-6 ${textColor} ${linkHover} transition drop-shadow-sm`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center gap-x-4">
          {user ? (
            <>
              <Link
                href={`/dashboard/${user.type}/profile`}
                className={`text-sm font-semibold leading-6 ${textColor} ${linkHover} transition`}
              >
                Profile
              </Link>
              <button
                onClick={logout}
                className={`text-sm font-semibold leading-6 ${textColor} ${linkHover} transition`}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`rounded-md px-4 py-2 text-sm font-semibold transition ${loginButtonClasses}`}
              >
                Log in
              </Link>
              <Link
                href="/register"
                className={`rounded-md px-4 py-2 text-sm font-semibold shadow-sm transition ${getStartedClasses}`}
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Mobile menu – unchanged */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${mobileMenuOpen ? "" : "pointer-events-none"}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className={`fixed inset-0 bg-gray-900/40 backdrop-blur-[1px] transition-opacity duration-300 ease-out ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />
        <div
          className={`fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 shadow-xl transition-transform duration-300 ease-out sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="text-2xl font-bold text-gray-900">BioMarin</span>
            </Link>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="py-6">
                {user ? (
                  <>
                    <Link
                      href={`/dashboard/${user.type}/profile`}
                      className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50 w-full text-left"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Log in
                    </Link>
                    <Link
                      href="/register"
                      className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}