"use client";

import {
  faArrowRight,
  faBolt,
  faClock,
  faFire,
  faHourglassHalf,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function DealsBanners() {
  return (
    <section className="py-10">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-6">

          {/* BANNER 1 */}
          <div className="rounded-2xl bg-emerald-600 p-8 text-white shadow-md">

            <div className="mb-4 inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
              <FontAwesomeIcon icon={faClock} className="text-xs" />
              <span>Deal Of The Day</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Fresh Organic Fruits
            </h3>

            <p className="text-white/90 mb-5">
              Get Up To 40% Off On Selected Organic Fruits
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { icon: faFire, text: "Best Seller" },
                { icon: faHourglassHalf, text: "Limited Stock" },
                { icon: faTruck, text: "Free Shipping" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white/20 px-3 py-2 rounded-lg text-sm"
                >
                  <FontAwesomeIcon icon={item.icon} />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-white text-emerald-600 px-5 py-2 rounded-full font-medium hover:bg-gray-100 transition"
            >
              Shop Now
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

          {/* BANNER 2 */}
          <div className="rounded-2xl bg-orange-500 p-8 text-white shadow-md">

            <div className="mb-4 inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
              <FontAwesomeIcon icon={faBolt} />
              <span>New Arrivals</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Exotic Vegetables
            </h3>

            <p className="text-white/90 mb-5">
              Discover Our Latest Collection Of Premium Vegetables
            </p>

            <div className="flex items-center gap-4 mb-6">
              <div className="text-3xl font-bold">25% OFF</div>
              <div className="text-sm text-white/80">
                Use code: <span className="font-bold">FRESH25</span>
              </div>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-white text-orange-600 px-5 py-2 rounded-full font-medium hover:bg-gray-100 transition"
            >
              Shop Now
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}