import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 dark:from-gray-800 dark:via-purple-900/20 dark:to-cyan-900/20">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 p-1 shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all group">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-12 relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ec4899' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}></div>
            </div>

            {/* Floating emojis */}
            <div className="absolute top-4 right-4 text-4xl animate-bounce">⭐</div>
            <div className="absolute bottom-4 left-4 text-3xl animate-bounce delay-300">✨</div>
            <div className="absolute top-1/2 right-8 text-3xl animate-pulse">🚀</div>

            <div className="relative z-10 text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/50 dark:to-purple-900/50 rounded-full border-2 border-pink-300 dark:border-pink-500/50 shadow-lg mb-4">
                <Sparkles className="w-4 h-4 text-pink-600 dark:text-pink-400 animate-spin" />
                <span className="text-sm font-black text-pink-600 dark:text-pink-400">GET STARTED NOW!</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                Ready to Transform Your Business? 🚀
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto font-medium">
                Join hundreds of companies leveraging AI to drive growth and
                innovation. Start your journey today! ⚡
              </p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4">
                <Input
                  type="email"
                  placeholder="Enter your email ✉️"
                  className="bg-gray-50 dark:bg-gray-800 border-2 border-purple-300 dark:border-purple-500/50 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:border-pink-500 dark:focus:border-pink-400 font-medium"
                />
                <Button className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 text-white font-black shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2 border-white/20">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4 animate-pulse" />
                </Button>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 font-bold">
                ✅ No credit card required • 🎁 Free consultation • ❌ Cancel anytime
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}