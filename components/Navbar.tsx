
import Image from 'next/image'
import Link from 'next/link'

const Page = () => {
  return (
    <header>
        <nav className="flex justify-between items-center p-5 border-b border-gray-300">
            <Link href="/" className="logo">
                <Image
                    src="/icons/logo.png"
                    alt="logo"
                    width={24}
                    height={24}
                />

                <p>DevEvent</p>
            </Link>

            <ul>
                <Link href="/">Home</Link>
                <Link href="#events" className="ml-5">Events</Link>
                <Link href="/about" className="ml-5">Create Event</Link>
            </ul>
        </nav>
    </header>
  )
}

export default Page