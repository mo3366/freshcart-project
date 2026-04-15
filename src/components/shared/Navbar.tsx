"use client";

import {
  faBars,
  faCartShopping,
  faChevronDown,
  faGift,
  faMagnifyingGlass,
  faPhone,
  faRightFromBracket,
  faTruck,
  faUserPlus,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import {
  faEnvelope,
  faHeart,
  faUser,
  faAddressCard,
} from "@fortawesome/free-regular-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import freshCartLogo from "../../assets/images/freshcart-logo.svg";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { AppState } from "@/store/store";
import useLogout from "@/features/auth/hooks/UseLogOut";

export default function Navbar() {
  const accountRef = useRef<HTMLDivElement>(null);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const { logout } = useLogout();
  const { isAuthenticated, userInfo } = useSelector(
    (state: AppState) => state.auth
  );

  const { numOfCartItems } = useSelector((state: AppState) => state.cart);
  const { count } = useSelector((state: AppState) => state.wishlist);

  const pathName = usePathname();
  const router = useRouter();

  const [searchValue, setSearchValue] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleSearch() {
    if (searchValue.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchValue)}`);
      setSearchValue("");
      setIsMenuOpen(false);
    }
  }

  function toggleAccount() {
    setIsAccountOpen(!isAccountOpen);
  }

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        accountRef.current &&
        !accountRef.current.contains(e.target as HTMLElement)
      ) {
        setIsAccountOpen(false);
      }
    };

    if (isAccountOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isAccountOpen]);

  return (
    <>
      {/* فوق BAR */}
      <nav className="bg-gray-50 py-2 hidden lg:flex border-b">
        <div className="container flex justify-between items-center text-sm text-gray-600">

          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faTruck} className="text-green-500" />
              Free Shipping on Orders 500 EGP
            </div>

            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faGift} className="text-green-500" />
              New Arrivals Daily
            </div>
          </div>

          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faPhone} />
              +1 (800) 123-4567
            </span>

            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faEnvelope} />
              support@freshcart.com
            </span>

            {!isAuthenticated ? (
              <>
                <Link href="/login">Sign In</Link>
                <Link href="/signup">Sign Up</Link>
              </>
            ) : (
              <span>{userInfo?.name}</span>
            )}
          </div>
        </div>
      </nav>

      {/*  تحت NAVBAR */}
      <nav className=" container w-full flex items-center justify-between px-8 py-4 bg-white shadow-sm">

        {/* LOGO */}
        <Link href="/">
          <Image src={freshCartLogo} alt="logo" className="w-40" />
        </Link>

        {/* SEARCH */}
        <div className="flex-1 mx-17 relative hidden lg:block">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search "
            className="w-full px-6 py-3 rounded-full bg-gray-100 border border-gray-200 focus:ring-2 focus:ring-green-400 outline-none"
          />

          <button
            onClick={handleSearch}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
        </div>




{/* NAV LINKS */}

      <nav className="hidden lg:flex items-center m-0 p-0 bg-white">
  <div className="container flex justify-between items-center py-3">

    {/* LEFT SIDE */}
    <div className="flex items-center gap-8">

      {/* CATEGORIES DROPDOWN */}
      <div className="relative group">
        <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-md">
          <span>All Categories</span>
          <FontAwesomeIcon
            icon={faChevronDown}
            className="transition group-hover:rotate-180"
          />
        </button>

        <div className="hidden group-hover:block absolute top-12 left-0 bg-white shadow-lg rounded-lg w-56 z-50">
          <ul className="divide-y">

            <li>
              <Link className="block p-3 hover:bg-gray-100" href="/search?category=men">
                Men's Fashion
              </Link>
            </li>

            <li>
              <Link className="block p-3 hover:bg-gray-100" href="/search?category=women">
                Women's Fashion
              </Link>
            </li>

            <li>
              <Link className="block p-3 hover:bg-gray-100" href="/search?category=baby">
                Baby & Toys
              </Link>
            </li>

            <li>
              <Link className="block p-3 hover:bg-gray-100" href="/search?category=beauty">
                Beauty & Health
              </Link>
            </li>

            <li>
              <Link className="block p-3 hover:bg-gray-100" href="/categories">
                View All
              </Link>
            </li>

          </ul>
        </div>
      </div>

      {/* NAV LINKS */}
      <ul className="flex gap-6 font-medium">

        <li>
          <Link
            href="/"
            className={`${
              pathName === "/" ? "text-green-500" : "hover:text-green-500"
            }`}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            href="/shop"
            className={`${
              pathName === "/shop" ? "text-green-500" : "hover:text-green-500"
            }`}
          >
            Shop
          </Link>
        </li>

        <li>
          <Link
            href="/brands"
            className={`${
              pathName === "/brands" ? "text-green-500" : "hover:text-green-500"
            }`}
          >
            Brands
          </Link>
        </li>

      </ul>
    </div>

  </div>
</nav>




        {/* iconss */}
        <div className="flex items-center gap-6" ref={accountRef}>

          {/* wishlist */}
          <Link href="/wishlist" className="relative text-gray-600 hover:text-green-500">
            <FontAwesomeIcon icon={faHeart} className="text-xl" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
              {count}
            </span>
          </Link>

          {/* cart */}
          <Link href="/cart" className="relative text-gray-600 hover:text-green-500">
            <FontAwesomeIcon icon={faCartShopping} className="text-xl" />
            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full px-1">
              {numOfCartItems}
            </span>
          </Link>

          {/* account */}
         <div className="relative">
  <button
    onClick={toggleAccount}
    className="text-gray-600 hover:text-green-500"
  >
    <FontAwesomeIcon icon={faUser} className="text-xl" />
  </button>

  {isAccountOpen && (
    <div className="absolute right-0 mt-3 w-56 bg-white shadow-lg rounded-xl p-3 z-50">
      <ul className="space-y-2 text-sm">

        <li>
          <Link
            href="/profile"
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-green-100 hover:text-green-500 transition"
          >
            <FontAwesomeIcon icon={faUser} />
            My Profile
          </Link>
        </li>

        <li>
          <Link
            href="/orders"
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-green-100 hover:text-green-500 transition"
          >
            <FontAwesomeIcon icon={faCartShopping} />
            My Orders
          </Link>
        </li>

        <li>
          <Link
            href="/wishlist"
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-green-100 hover:text-green-500 transition"
          >
            <FontAwesomeIcon icon={faHeart} />
            My Wishlist
          </Link>
        </li>

        <li>
          <Link
            href="/profile/addresses"
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-green-100 hover:text-green-500 transition"
          >
            <FontAwesomeIcon icon={faAddressCard} />
            Addresses
          </Link>
        </li>

        <li>
          <Link
            href="/profile/settings"
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-green-100 hover:text-green-500 transition"
          >
            <FontAwesomeIcon icon={faUser} />
            Settings
          </Link>
        </li>

        <li className="border-t pt-3">
          <button
            onClick={logout}
            className="flex items-center gap-2 text-red-500 hover:text-red-600 w-full"
          >
            <FontAwesomeIcon icon={faRightFromBracket} />
            Sign Out
          </button>
        </li>

      </ul>
    </div>
  )}
</div>

          {/* mobile*/}
          <button className="lg:hidden" onClick={toggleMenu}>
            <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
          </button>

        </div>
      </nav>


    </>
  );
}