import Link from "next/link";

const reserveUrl =
  "https://direct-book.com/properties/velvetsuites-kimironko?locale=en&items[0][adults]=2&items[0][children]=0&items[0][infants]=0&currency=USD&checkInDate=2026-10-09&checkOutDate=2026-10-10&trackPage=yes";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-t-4 border-[#1c1c1c] bg-white shadow-[0_1px_6px_rgba(0,0,0,0.12)]">
<<<<<<< HEAD
      <div className="mx-auto flex h-14 max-w-[1426px] items-center justify-between gap-6 px-4 text-[15px]">
=======
      <div className="mx-auto flex h-14 max-w-[1426px] items-center justify-end gap-6 px-4 text-[15px] md:pr-0">
        {/* Main menu */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/"
            className="font-medium transition duration-300 hover:text-[#4a0000]"
          >
            Home
          </Link>

          <Link
            href="/#rooms"
            className="font-medium transition duration-300 hover:text-[#4a0000]"
          >
            Rooms
          </Link>

          <Link
            href="/about"
            className="font-medium transition duration-300 hover:text-[#4a0000]"
          >
            About Us
          </Link>

          <Link
            href="/gallery"
            className="font-medium transition duration-300 hover:text-[#4a0000]"
          >
            Gallery
          </Link>

          <Link
            href="/policies"
            className="font-medium transition duration-300 hover:text-[#4a0000]"
          >
            Policies
          </Link>

          <Link
            href="/contact"
            className="font-medium transition duration-300 hover:text-[#4a0000]"
          >
            Contact
          </Link>

          <a
            href="tel:+250780925118"
            className="rounded-full bg-[#4a0000] px-5 py-2 font-semibold text-white transition duration-300 hover:bg-[#650000]"
          >
            Reserve Now
          </a>
        </nav>

        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <Link
            href="/#rooms"
            className="text-[13px] font-medium hover:text-[#4a0000]"
          >
            Rooms
          </Link>

          <a
            href="tel:+250780925118"
            className="rounded-full bg-[#4a0000] px-4 py-2 text-[11px] font-semibold text-white"
          >
            Reserve
          </a>
        </div>

>>>>>>> 49b6c25e07c9dbcaecaf52edcd4fc368bd177bbc
        {/* Velvet Suites logo */}
        <Link
          href="/"
          aria-label="Velvet Suites"
<<<<<<< HEAD
          className="flex h-full items-center"
=======
          className="-mt-1 flex h-[calc(3.5rem+4px)] w-[150px] items-center justify-center bg-white px-2"
>>>>>>> 49b6c25e07c9dbcaecaf52edcd4fc368bd177bbc
        >
          <img
            src="/VELVET SUITES-01.png"
            alt="Velvet Suites"
<<<<<<< HEAD
            className="max-h-[48px] w-auto max-w-[145px] object-contain"
=======
            className="max-h-[60px] w-auto max-w-[145px] object-contain"
>>>>>>> 49b6c25e07c9dbcaecaf52edcd4fc368bd177bbc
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
