
import React from "react";
import Image from "next/image";

const Support = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 md:px-8">
      <div className="flex flex-col items-start gap-8 rounded-xl border-b border-gray-700 bg-darkBlue p-5 sm:p-8 md:flex-row md:items-center md:gap-10 md:px-16">

        {/* Text Content */}
        <div className="w-full flex-1">
          <h2 className="mt-5 font-poppins text-3xl font-bold leading-tight text-gray-900 sm:text-5xl">
            <span className="relative inline-block">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] opacity-30 blur-lg"
              />
              <span className="relative">
                Let us know for support.
              </span>
            </span>
          </h2>

          <p className="mb-8 mt-6 text-justify leading-relaxed text-black">
            I am the founder of Wako Software Solutions and a bestselling
            online instructor. My mission is to help aspiring software
            engineers develop their skills, unlock opportunities to earn
            income, and ultimately transform their lives for the better.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/contact"
              className="rounded-lg bg-fuchsia-500 px-6 py-3 font-semibold text-white shadow transition hover:bg-fuchsia-800"
            >
              Contact Us
            </a>

            <a
              href="tel:+251XXXXXXXXX"
              className="rounded-lg bg-gray-700 px-6 py-3 font-semibold text-white shadow transition hover:bg-gray-900"
            >
              Call for Support
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="flex w-full flex-1 justify-center md:justify-end">
          <Image
            src="/assets/images/support1.png"
            alt="Customer support"
            width={400}
            height={300}
            sizes="(max-width: 768px) 100vw, 400px"
            className="h-auto w-full max-w-xs rounded-lg object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default Support;
