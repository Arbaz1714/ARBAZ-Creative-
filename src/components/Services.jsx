import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/agencyData';

const Services = () => {
  return (
    <section
      id="services"
      className="bg-[#060E1F] py-20 md:py-28 lg:py-32 border-b border-white/10"
    >
      <div className="container-editorial">
        {/* Heading */}
        <div className="reveal-up pb-12 md:pb-16 border-b border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#DFBE6C] uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE6C]" />
              <span>Services</span>
            </p>
            <h2 className="font-condensed font-semibold uppercase text-white text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[0.9]">
              What We <span className="text-[#DFBE6C]">Deliver.</span>
            </h2>
          </div>
          <p className="text-sm text-[#9AA7BD] max-w-sm lg:text-right">
            Minimal, focused disciplines engineered to turn creative direction
            into audience reach.
          </p>
        </div>

        {/* Minimal Typography-Driven Rows */}
        <div className="divide-y divide-white/12 border-b border-white/12">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="reveal-up group py-8 md:py-11 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start md:items-center transition-colors duration-200 hover:bg-white/[0.025] px-2 -mx-2 rounded-xl"
            >
              <div className="md:col-span-1">
                <span className="font-condensed text-2xl text-[#C6A14A]">
                  {service.number}
                </span>
              </div>

              <div className="md:col-span-5">
                <h3 className="font-condensed font-semibold uppercase text-[clamp(2rem,3.8vw,3.1rem)] leading-[0.95] text-white group-hover:text-[#DFBE6C] transition-colors">
                  {service.title}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm sm:text-[15px] text-[#A9B7CF] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="md:col-span-1 flex md:justify-end">
                <a
                  href="#contact"
                  aria-label={`Enquire about ${service.title}`}
                  className="w-11 h-11 rounded-full border border-white/20 group-hover:border-[#C6A14A] group-hover:bg-[#C6A14A] text-white group-hover:text-[#060E1F] flex items-center justify-center transition-all duration-200"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
