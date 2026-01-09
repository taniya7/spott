import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="fixed top-0 right-0 left-0 bg-background/50 backdrop-blur-xl z-20 border-b">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/logo.png"
            alt="Spott Logo"
            width={500}
            height={500}
            className="w-full h-11"
          />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
