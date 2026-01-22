import { Facebook, Twitter, Linkedin, Instagram, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 py-12 px-4 sm:px-6 lg:px-8 border-t-4 border-purple-500 relative overflow-hidden">
      {/* Anime background elements */}
      <div className="absolute top-10 right-20 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 left-20 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent flex items-center gap-2">
              ⚡ AI Agency
            </h3>
            <p className="text-sm font-medium">
              Empowering businesses with cutting-edge AI solutions for a smarter
              future! 🌟
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-pink-400 transition-all hover:scale-125 transform">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-purple-400 transition-all hover:scale-125 transform">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-cyan-400 transition-all hover:scale-125 transform">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-pink-400 transition-all hover:scale-125 transform">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-black text-white mb-4 flex items-center gap-2">
              Services 🎯
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  🧠 Machine Learning
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  🤖 AI Chatbots
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  📊 Data Analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  ⚡ Process Automation
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-black text-white mb-4 flex items-center gap-2">
              Company 🏢
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  Careers
                </a>
              </li>
              <li>
                <a href="https://larryarrington.xyz" className="hover:text-cyan-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  Blog
                </a>
              </li>
              <li>
                <a href="mailto:larryarrington@pursuit.org" className="hover:text-pink-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-black text-white mb-4 flex items-center gap-2">
              Legal ⚖️
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors font-medium hover:translate-x-1 inline-block transform">
                  GDPR
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-gray-700 pt-8 text-center text-sm">
          <p className="flex items-center justify-center gap-2 font-bold">
            © 2026 Wanderer AI. Made with{" "}
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500 animate-pulse" />{" "}
            by awesome humans! ✨
          </p>
        </div>
      </div>
    </footer>
  );
}