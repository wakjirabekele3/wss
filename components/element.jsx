import React from "react";
import Image from "next/image";

const Element = () => {
  return (
    <div>
      <section className="w-full px-4 py-6 md:py-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-5 rounded-xl bg-fuchsia-50 p-4 sm:p-6 md:flex-row md:gap-8">
          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <h3 className="mb-2 text-sm font-semibold text-blue-600 md:text-base">
              Fast track your learning
            </h3>

            <h2 className="mb-3 text-2xl font-bold leading-tight text-gray-800 sm:text-3xl lg:text-4xl">
              Learning by Doing
            </h2>

            <p className="text-justify text-sm leading-6 text-gray-600 md:text-base">
              Learn programming skills from absolute scratch and build
              real-world projects. Our courses are designed to help you gain
              practical experience and develop the skills you need to succeed in
              the tech industry.
            </p>
          </div>

          {/* Image */}
          <div className="flex w-full justify-center md:w-1/2">
            <Image
              src="/assets/images/two.png"
              alt="Learning by doing"
              width={400}
              height={300}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-auto w-full max-w-xs rounded-l-lg object-contain"
            />
          </div>
        </div>
      </section>
      <section className="w-full px-4 py-6 md:py-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-5 rounded-xl bg-blue-50 p-4 sm:p-6 md:flex-row md:gap-8 mt-0">
          {/* Image */}
          <div className="flex w-full justify-center md:w-1/2">
            <Image
              src="/assets/images/one.png"
              alt="Put your Learning into Practice"
              width={400}
              height={300}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-auto w-full max-w-xs rounded-l-lg object-contain"
            />
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2 md:text-left">
            <h3 className="mb-2 text-sm font-semibold text-green-600 md:text-base">
              Step by Step Learning
            </h3>

            <h2 className="mb-3 text-2xl font-bold leading-tight text-gray-800 sm:text-3xl lg:text-4xl">
              Put your Learning <br/> Into Practice
            </h2>

            <p className="text-justify text-sm leading-6 text-gray-600 md:text-base">
            Apply your learning with real-world projects and learn everything to take you career to the next level. Our courses are designed to help you gain practical experience and develop the skills you need to succeed in the tech industry.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Element;
