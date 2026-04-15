"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faArrowLeft,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NotFoundPage() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-100 px-6 relative overflow-hidden">

      {/* BACKGROUND SHAPES */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-green-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-56 h-56 bg-green-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      {/* CARD */}
      <div
        className={`relative z-10 bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-2xl px-10 py-14 text-center max-w-xl w-full transition-all duration-700 ${
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >

        {/* ICON */}
        <div className="relative flex justify-center mb-6">
          <div className="absolute w-24 h-24 bg-green-100 rounded-full animate-ping"></div>

          <div className="relative bg-green-500 text-white p-6 rounded-full shadow-xl">
            <FontAwesomeIcon
              icon={faCartShopping}
              className="text-4xl"
            />
          </div>
        </div>

        {/* 404 */}
        <h1 className="text-7xl font-extrabold text-green-600 tracking-widest mb-3">
          404
        </h1>

        {/* TITLE */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Oops! Page not found
        </h2>

        {/* DESC */}
        <p className="text-gray-600 mb-8">
          The page you’re looking for doesn’t exist or has been moved.
          Try searching or go back to homepage.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full shadow-md hover:bg-green-600 transition"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to Home
          </Link>

          <Link
            href="/shop"
            className="flex items-center justify-center gap-2 border border-green-500 text-green-600 px-6 py-3 rounded-full hover:bg-green-50 transition"
          >
            <FontAwesomeIcon icon={faSearch} />
            Browse Shop
          </Link>

        </div>
      </div>
    </main>
  );
}