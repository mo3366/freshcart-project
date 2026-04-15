"use client";

import { useState } from "react";
import {
  faEnvelope,
  faTag,
  faStar,
  faFire,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function NewsletterImproved() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  const perks = [
    { icon: faTag, label: "Exclusive Offers" },
    { icon: faStar, label: "Member Discounts" },
    { icon: faFire, label: "Flash Sales" },
  ];

  return (
    <section className="py-24 bg-gradient-to-r from-emerald-500 to-green-500">
      <div className="max-w-6xl mx-auto p-10 md:p-16 bg-white rounded-3xl shadow-lg flex flex-col md:flex-row items-center gap-10">
        
        {/* Left */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <FontAwesomeIcon icon={faEnvelope} className="text-xl" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-snug">
            Subscribe & Get <span className="text-emerald-600">20% Off</span>
            <br />
            Your First Order
          </h2>

          <p className="text-gray-500 max-w-sm">
            Join thousands of happy customers and receive weekly offers and perks.
          </p>

          <form
            className="flex flex-col sm:flex-row gap-4 w-full md:w-auto"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <button className="px-8 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600">
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p className="mt-4 text-emerald-600 font-medium">
              🎉 You're now subscribed!
            </p>
          )}
        </div>

        {/* Right */}
        <div className="flex flex-col gap-5 w-full md:w-1/3">
          {perks.map((perk, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-emerald-50"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <FontAwesomeIcon icon={perk.icon} />
              </div>
              <span className="font-medium text-gray-700">
                {perk.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}