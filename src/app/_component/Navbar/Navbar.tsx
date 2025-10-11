"use client";
import React, { useContext, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/freshcart-logo.svg";
import { signOut, useSession } from "next-auth/react";
import { Menu, Sun, Moon, ShoppingCart, Heart } from "lucide-react";
import { cartContext } from "@/Context/CartContext";
import { wishContext } from "@/Context/wishlistContext";
import { usePathname } from "next/navigation";
import { useTheme } from "@/Context/ThemeContext";

export default function Navbar() {
  const { status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const cartCtx = useContext(cartContext);
  const wishCtx = useContext(wishContext);
  const themeCtx = useTheme();

  const numOfCartItems = cartCtx?.numOfCartItems ?? 0;
  const numOfWishItems = wishCtx?.numOfWishItems ?? 0;
  const dark = themeCtx?.dark ?? false;
  const toggle = themeCtx?.toggle ?? (() => {});

  const isAuthenticated = status === "authenticated";
  const showUnauth = status === "unauthenticated";
  const isLoading = status === "loading";

  const handleSignout = async () => {
    setIsSigningOut(true);
    try {
      localStorage.removeItem("userToken");
      await signOut({ callbackUrl: "/login" });
    } catch (error) {
      console.error("Sign out failed:", error);
      alert("Failed to sign out. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  };

  const pathname = usePathname();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLinkClassName = (
    path: string,
    isActive: boolean,
    customColors?: { active: string; inactive: string }
  ) => {
    const colors = customColors || {
      active:
        "text-green-600 font-bold bg-green-100 dark:bg-green-800 dark:text-green-300",
      inactive: "text-gray-900 dark:text-gray-200",
    };
    return `${
      isActive ? colors.active : colors.inactive
    } rounded-md px-2 py-1 transition-colors duration-300 ${
      !isActive ? "hover:bg-gray-200 dark:hover:bg-gray-700" : ""
    }`;
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full mb-5 transition-all duration-300 border-b border-gray-300 dark:border-gray-700 backdrop-blur-md  ${
        isScrolled
          ? "bg-gray-100/80 dark:bg-gray-900/70 shadow-md"
          : "bg-gray-200/60 dark:bg-gray-900/50"
      } ${isMenuOpen ? "z-[9999]" : "z-50"}`}
    >
      <div className="w-full md:w-[90%] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 p-5 relative">
        {/* Logo and Mobile Menu */}
        <div className="flex justify-between items-center w-full md:w-auto order-1 md:order-1">
          <Image src={logo} alt="FreshCart Logo" />
          <button
            className="md:hidden text-green-600 border rounded-sm border-green-600 p-2 cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Menu in Center */}
        <div
          className={`flex flex-col md:flex-row items-center md:gap-5 w-full md:w-auto justify-center order-2 md:order-2 ${
            isMenuOpen ? "flex" : "hidden"
          } md:flex`}
        >
          <ul className="flex flex-col md:flex-row items-center gap-5 md:gap-5 w-full md:w-auto justify-center">
            <li>
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className={getLinkClassName("/", pathname === "/")}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/product"
                onClick={() => setIsMenuOpen(false)}
                className={getLinkClassName(
                  "/product",
                  pathname === "/product"
                )}
              >
                Product
              </Link>
            </li>

            <li>
              <Link
                href="/categories"
                onClick={() => setIsMenuOpen(false)}
                className={getLinkClassName(
                  "/categories",
                  pathname === "/categories"
                )}
              >
                Categories
              </Link>
            </li>

            <li>
              <Link
                href="/brands"
                onClick={() => setIsMenuOpen(false)}
                className={getLinkClassName("/brands", pathname === "/brands")}
              >
                Brands
              </Link>
            </li>

            {isAuthenticated && (
              <>
                <li className="relative">
                  <Link
                    href="/cart"
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-1 ${getLinkClassName(
                      "/cart",
                      pathname === "/cart"
                    )}`}
                  >
                    <span className="font-medium">Cart</span>
                    <ShoppingCart className="w-5 h-5" />
                    {numOfCartItems > 0 && (
                      <span className="absolute -top-2 -right-3 bg-green-600 dark:bg-green-400 text-white rounded-full px-2 py-0 text-xs font-bold shadow-md">
                        {numOfCartItems}
                      </span>
                    )}
                  </Link>
                </li>

                <li className="relative">
                  <Link
                    href="/wish"
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-1 ${getLinkClassName(
                      "/wish",
                      pathname === "/wish",
                      {
                        active:
                          "text-red-500 font-bold bg-red-100 dark:bg-red-800 dark:text-red-300",
                        inactive: "text-gray-900 dark:text-gray-200",
                      }
                    )}`}
                  >
                    <span className="font-medium">Wishlist</span>
                    <Heart className="w-5 h-5 text-red-500" />
                    {numOfWishItems > 0 && (
                      <span className="absolute -top-2 -right-3 bg-red-600 dark:bg-red-400 text-white rounded-full px-2 py-0 text-xs font-bold shadow-md">
                        {numOfWishItems}
                      </span>
                    )}
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* Dark Mode Toggle (Mobile) */}
          <div className="mt-3 md:hidden flex justify-center gap-2">
            <button
              onClick={toggle}
              className="p-2 rounded-md bg-gray-300 dark:bg-gray-700 text-black dark:text-white cursor-pointer transition-transform duration-300 hover:rotate-12"
            >
              {dark ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {isAuthenticated && (
              <button
                onClick={handleSignout}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 transition text-white rounded flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSigningOut}
              >
                {isSigningOut ? (
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    ></path>
                  </svg>
                ) : (
                  "Signout"
                )}
              </button>
            )}
          </div>
        </div>

        {/* Desktop Right Section */}
        <div className="hidden md:flex order-3 items-center gap-2">
          {isLoading && (
            <div className="flex gap-2">
              <div className="w-16 h-8 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="w-20 h-8 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
          )}

          {showUnauth && (
            <>
              <Link
                href="/login"
                className={getLinkClassName("/login", pathname === "/login")}
              >
                Login
              </Link>
              <Link
                href="/register"
                className={getLinkClassName(
                  "/register",
                  pathname === "/register"
                )}
              >
                Register
              </Link>
            </>
          )}

          <button
            onClick={toggle}
            className="p-2 rounded-md bg-gray-300 dark:bg-gray-700 text-black dark:text-white cursor-pointer transition-transform duration-300 hover:rotate-12"
          >
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {isAuthenticated && (
            <button
              onClick={handleSignout}
              className="px-3 py-1 bg-red-500 hover:bg-red-600 transition text-white rounded flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSigningOut}
            >
              {isSigningOut ? (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : (
                "Signout"
              )}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
