const locations = [
  {
    name: "Velvet Suites Remera",
    shortName: "Remera",
    address: "10 KG 111 Street, Remera, Kigali",
    phone: "+250 780 925 118",
    phoneHref: "tel:+250780925118",
    email: "velvetsuites20@gmail.com",
    emailHref: "mailto:velvetsuites20@gmail.com",
  },
  {
    name: "Velvet Suites Kimironko",
    shortName: "Kimironko",
    address: "10 KG 143 Street, Kimironko, Kigali",
    phone: "+250 795 336 674",
    phoneHref: "tel:+250795336674",
    email: "kimironko@velvetsuites.rw",
    emailHref: "mailto:kimironko@velvetsuites.rw",
  },
];

export default function VelvetExperience() {
  return (
    <section id="contact" className="bg-[#f6f6f4] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#9a6c20] sm:text-[12px]">
            Contact Us
          </p>

          <h2 className="mt-3 font-serif text-[34px] font-medium leading-tight text-[#171717] sm:text-[42px] lg:text-[48px]">
            Get in touch with
            <span className="block text-[#4a0000]">Velvet Suites.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-gray-600 sm:text-[16px]">
            Contact our Remera or Kimironko location for reservations, enquiries
            or assistance with your stay in Kigali.
          </p>
        </div>

        {/* Location cards */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2 lg:gap-7">
          {locations.map((location) => (
            <div
              key={location.name}
              className="group relative overflow-hidden rounded-[26px] border border-gray-200 bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,0,0,0.10)] sm:p-8"
            >
              {/* Top decoration */}
              <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[#4a0000]/[0.05]" />

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9a6c20]">
                      Velvet Suites
                    </p>

                    <h3 className="mt-2 font-serif text-[28px] font-medium text-[#171717] sm:text-[32px]">
                      {location.shortName}
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#4a0000] text-[22px] text-white shadow-lg">
                    ⌂
                  </div>
                </div>

                <div className="mt-7 space-y-5">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#f6eeee] text-[#4a0000]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                      >
                        <path
                          d="M12 21s-7-6-7-11a7 7 0 1 1 14 0c0 5-7 11-7 11Z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                        Address
                      </p>

                      <p className="mt-1 text-[14px] leading-6 text-[#333] sm:text-[15px]">
                        {location.address}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#f6eeee] text-[#4a0000]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                      >
                        <path
                          d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5C3 13.6 10.4 21 19.5 21a1.5 1.5 0 0 0 1.5-1.5V17l-4-1-1.2 2c-3.9-1.7-6.1-3.9-7.8-7.8l2-1.2L9 5 7 3Z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                        Phone
                      </p>

                      <a
                        href={location.phoneHref}
                        className="mt-1 block text-[14px] font-medium text-[#333] transition hover:text-[#4a0000] sm:text-[15px]"
                      >
                        {location.phone}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#f6eeee] text-[#4a0000]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path
                          d="m4 7 8 6 8-6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                        Email
                      </p>

                      <a
                        href={location.emailHref}
                        className="mt-1 block break-all text-[14px] font-medium text-[#333] transition hover:text-[#4a0000] sm:text-[15px]"
                      >
                        {location.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap gap-3 border-t border-gray-100 pt-6">
                  <a
                    href={location.phoneHref}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full bg-[#4a0000] px-5 text-[13px] font-semibold text-white transition duration-300 hover:bg-[#650000]"
                  >
                    Call {location.shortName}
                  </a>

                  <a
                    href={location.emailHref}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full border border-[#4a0000] px-5 text-[13px] font-semibold text-[#4a0000] transition duration-300 hover:bg-[#4a0000] hover:text-white"
                  >
                    Send Email
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom message */}
        <div className="mx-auto mt-8 max-w-5xl rounded-[20px] bg-[#160707] px-5 py-5 text-center text-white sm:px-8">
          <p className="text-[14px] leading-6 text-gray-300">
            Need help choosing a location?
            <a
              href="tel:+250780925118"
              className="ml-2 font-semibold text-[#d8b66b] transition hover:text-white"
            >
              Call Velvet Suites →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
