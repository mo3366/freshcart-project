"use client";

import { faClock, faShieldHalved, faTruck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function LoginHero() {
  return (
    <section className="hidden lg:flex items-center justify-center bg-white p-16 rounded-l-3xl">
      
      <div className="max-w-xl w-full text-center">

        {/* IMAGE */}
        <div className="mb-10 flex justify-center">
          <div className="w-500 h-60 rounded-2xl flex items-center justify-center ">
            <img
              src="https://storage.googleapis.com/uxpilot-auth.appspot.com/2e5810ff3e-e750761ebcd4ae5907db.png"
              alt="shopping"
              className="w-70 object-contain"
            />
          </div>
        </div>

        {/* TITLE */}
        <h2 className="text-4xl font-bold text-gray-800 leading-snug">
          Welcome Back 
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-5 text-gray-500 text-base">
          Log in to continue shopping fresh groceries with fast delivery and secure checkout.
        </p>

        {/* FEATURES */}
        <div className="mt-10 grid grid-cols-3 gap-6 text-center text-gray-600 text-sm">

          <div className="space-y-2">
            <FontAwesomeIcon icon={faTruck} className="text-gray-500 text-lg" />
            <p>Free Delivery</p>
          </div>

          <div className="space-y-2">
            <FontAwesomeIcon icon={faShieldHalved} className="text-gray-500 text-lg" />
            <p>Secure Payment</p>
          </div>

          <div className="space-y-2">
            <FontAwesomeIcon icon={faClock} className="text-gray-500 text-lg" />
            <p>24/7 Support</p>
          </div>

        </div>

      </div>
    </section>
  );
}