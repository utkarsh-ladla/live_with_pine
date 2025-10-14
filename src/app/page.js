// src/app/page.js
import Link from "next/link";

export const metadata = {
  title: "Pine Live - Free Video Calling & Online Gaming Platform",
  description: "Connect with friends through crystal-clear video calls and enjoy multiplayer games together. Free, secure, and instant - no downloads required.",
  keywords: "video calling, online gaming, video chat, multiplayer games, free video calls",
  openGraph: {
    title: "Pine Live - Free Video Calling & Online Gaming Platform",
    description: "Connect with friends through crystal-clear video calls and enjoy multiplayer games together.",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          <header className="text-center space-y-6 mb-16">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
              Connect, Play,
              <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Stay Together
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Experience seamless video calling and multiplayer gaming in one powerful platform. Built for connection, designed for joy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link 
                href="/start" 
                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto text-center"
              >
                Start Free Call
              </Link>
              <Link 
                href="/games" 
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:border-blue-600 dark:hover:border-cyan-600 hover:shadow-lg transition-all duration-300 w-full sm:w-auto text-center"
              >
                Browse Games
              </Link>
            </div>
          </header>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
            <article className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">100%</div>
              <div className="text-gray-600 dark:text-gray-400 mt-2">Free Forever</div>
            </article>
            <article className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">HD</div>
              <div className="text-gray-600 dark:text-gray-400 mt-2">Video Quality</div>
            </article>
            <article className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">0s</div>
              <div className="text-gray-600 dark:text-gray-400 mt-2">Setup Time</div>
            </article>
            <article className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">∞</div>
              <div className="text-gray-600 dark:text-gray-400 mt-2">Call Duration</div>
            </article>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 sm:px-12 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <header className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Powerful features that make staying connected effortless
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Video Calling Feature */}
            <article className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-850 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Crystal Clear Calls
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Experience HD video and audio quality with adaptive streaming that adjusts to your connection. No lag, no pixelation.
              </p>
            </article>

            {/* Screen Sharing */}
            <article className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-850 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Screen Sharing
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Share your screen instantly for presentations, collaboration, or showing content to friends and colleagues.
              </p>
            </article>

            {/* Multiplayer Games */}
            <article className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-850 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Play Together
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Enjoy a curated collection of multiplayer games while on call. From classics to modern favorites, all built-in.
              </p>
            </article>

            {/* No Downloads */}
            <article className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-850 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Instant Access
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                No apps to download, no accounts required. Just open your browser and start connecting within seconds.
              </p>
            </article>

            {/* Security */}
            <article className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-850 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Private & Secure
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                End-to-end encryption keeps your conversations private. Your data is never stored or sold to third parties.
              </p>
            </article>

            {/* Cross Platform */}
            <article className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-850 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Any Device
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Works seamlessly on desktop, tablet, and mobile. Same great experience across all your devices.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          <header className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Get Started in Seconds
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Three simple steps to connect with anyone, anywhere
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-12">
            <article className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Create Room
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Click "Start Free Call" and get a unique room link instantly. No signup needed.
              </p>
            </article>

            <article className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Share Link
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Send the link to friends via text, email, or any messaging app. They join with one click.
              </p>
            </article>

            <article className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Connect & Play
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Start your video call and launch games together. It's that simple, it's that fast.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 sm:px-12 bg-gradient-to-br from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to Connect?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join thousands who are already connecting and playing together on Pine Live. Free forever, no credit card required.
          </p>
          <Link 
            href="/start" 
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Start Your First Call Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 sm:px-12 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Product</h3>
              <nav className="space-y-2">
                <Link href="/video-chat" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Video Chat
                </Link>
                <Link href="/games" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Games
                </Link>
                <Link href="/features" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Features
                </Link>
              </nav>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Company</h3>
              <nav className="space-y-2">
                <Link href="/about" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  About Us
                </Link>
                <Link href="/blog" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Blog
                </Link>
                <Link href="/contact" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Contact
                </Link>
              </nav>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Legal</h3>
              <nav className="space-y-2">
                <Link href="/privacy" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Cookie Policy
                </Link>
              </nav>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Connect</h3>
              <nav className="space-y-2">
                <a href="#" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Twitter
                </a>
                <a href="#" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  LinkedIn
                </a>
                <a href="#" className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  GitHub
                </a>
              </nav>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2025 Pine Live. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}