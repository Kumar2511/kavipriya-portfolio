import React from "react";

const Certificates = () => {
  return (
    <section className="bg-[#ff2a2a] pt-20 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans">

      {/* Torn Paper Divider */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-20 fill-[#0a0a0a]"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8C242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-4xl mx-auto relative z-20 text-center">

        <h2
          data-aos="fade-up"
          className="text-4xl md:text-5xl font-black text-black mb-4"
        >
          Certification
        </h2>

        <h3
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-2xl md:text-3xl font-bold text-white mt-8"
        >
          AI-Powered Digital Marketing Certified
        </h3>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-red-100 text-lg mt-2"
        >
          WHY Tap
        </p>

        <a
          data-aos="zoom-in"
          data-aos-delay="300"
          href="/whytap-ai-digital-marketing.jpeg"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-10 px-8 py-4 bg-black text-white font-semibold rounded-xl shadow-lg hover:bg-white hover:text-black transition-all duration-300"
        >
          📄 View Certificate
        </a>

      </div>

      {/* Decorative Stars */}
      <div className="absolute top-16 left-6 md:left-16 text-black opacity-20 animate-pulse">
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>

      <div
        className="absolute bottom-20 right-8 md:right-24 text-black opacity-20 animate-pulse"
        style={{ animationDelay: "1.5s" }}
      >
        <svg className="w-14 h-14" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>

    </section>
  );
};

export default Certificates;