import Link from "next/link";

const reserveUrl =
  "https://direct-book.com/properties/velvetsuites-kimironko?locale=en&items[0][adults]=2&items[0][children]=0&items[0][infants]=0&currency=USD&checkInDate=2026-10-09&checkOutDate=2026-10-10&trackPage=yes";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-t-4 border-[#1c1c1c] bg-white shadow-[0_1px_6px_rgba(0,0,0,0.12)]">
      <div className="mx-auto flex h-14 max-w-[1426px] items-center justify-between gap-6 px-4 text-[15px]">
        {/* Velvet Suites logo */}
        <Link
          href="/"
          aria-label="Velvet Suites"
          className="flex h-full items-center"
        >
          <img
            src="/vel.png"
            alt="Velvet Suites"
            className="max-h-[48px] w-auto max-w-[145px] object-contain"
          />
        </Link>

        <a
          href={reserveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#4a0000] px-5 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-[#650000]"
        >
          Reserve Now
        </a>
      </div>
    </header>
  );
}
