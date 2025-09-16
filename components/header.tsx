import Link from "next/link"

export function Header() {
  return (
    <header className="flex items-center justify-between p-6 sticky top-0 bg-[#f8f8f8]/80 backdrop-blur-sm z-50">
      <Link href="/" className="flex items-center space-x-3">
        <div className="flex space-x-1">
          <div className="h-2 w-2 rounded-full bg-black"></div>
          <div className="h-2 w-2 rounded-full bg-black"></div>
        </div>
        <span className="font-semibold text-lg">Checkify</span>
      </Link>
      <nav className="hidden md:flex items-center space-x-8">
        <Link href="/#features" className="text-sm hover:underline">
          Features
        </Link>
        <Link href="/#how-it-works" className="text-sm hover:underline">
          How It Works
        </Link>
        <Link href="/#pricing" className="text-sm hover:underline">
          Pricing
        </Link>
        <Link href="/about" className="text-sm hover:underline">
          About
        </Link>
      </nav>
      <div className="flex items-center space-x-6">
        <button className="text-sm">EN</button>
        <Link href="/contact" className="text-sm hover:underline">
          CONTACT US
        </Link>
        <Link href="/signin" className="text-sm hover:underline font-medium">
          SIGN IN
        </Link>
        <button className="flex flex-col space-y-1 md:hidden">
          <span className="h-0.5 w-6 bg-black"></span>
          <span className="h-0.5 w-6 bg-black"></span>
        </button>
      </div>
    </header>
  )
}
