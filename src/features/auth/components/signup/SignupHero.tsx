"use client";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserPlus,
  faLeaf,
  faTruck,
  faShieldHeart,
} from "@fortawesome/free-solid-svg-icons";

export default function SignupHero() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <section className="relative hidden lg:flex items-center justify-center bg-green-600 rounded-l-3xl p-16 overflow-hidden text-white">
      
      <div className="relative grid grid-cols-1 gap-10 text-center max-w-lg">

        {/* Icon */}
        <div
          className={`flex justify-center transition-all duration-700 ${
            animate ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
        >
          <div className="w-24 h-24 flex items-center justify-center bg-white text-green-600 rounded-full shadow-lg">
            <FontAwesomeIcon icon={faUserPlus} className="text-3xl" />
          </div>
        </div>

        {/* Title */}
        <div
          className={`transition-all duration-700 delay-200 ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="text-4xl font-bold leading-snug">
            Create Account
          </h2>
        </div>

        {/* Description */}
        <p
          className={`text-green-100 text-lg transition-opacity duration-700 delay-300 ${
            animate ? "opacity-100" : "opacity-0"
          }`}
        >
          Discover a smarter way to shop groceries. Fresh produce, fast
          delivery, and secure checkout — all tailored for your lifestyle.
        </p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-6 mt-4 text-sm">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 bg-white text-green-600 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon={faLeaf} />
            </div>
            <span>Organic Picks</span>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 bg-white text-green-600 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon={faTruck} />
            </div>
            <span>Fast Delivery</span>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 bg-white text-green-600 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon={faShieldHeart} />
            </div>
            <span>Safe Checkout</span>
          </div>
        </div>

      </div>
    </section>
  );
}