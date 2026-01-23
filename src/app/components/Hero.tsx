import { Button } from "@/app/components/ui/button";
import { ArrowRight, Sparkles, Zap, Star } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-cyan-900/20 relative overflow-hidden">
      {/* Anime-style background elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-pink-300/30 dark:bg-pink-500/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-purple-300/30 dark:bg-purple-500/20 rounded-full blur-xl animate-pulse delay-75"></div>
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-cyan-300/30 dark:bg-cyan-500/20 rounded-full blur-xl animate-pulse delay-150"></div>
      
      {/* Geometric shapes */}
      <div className="absolute top-32 right-10 text-pink-400/20 dark:text-pink-500/30 text-6xl rotate-12 animate-bounce">★</div>
      <div className="absolute bottom-32 left-10 text-cyan-400/20 dark:text-cyan-500/30 text-5xl -rotate-12 animate-bounce delay-300">◆</div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 rounded-full border-2 border-pink-300 dark:border-pink-500/50 shadow-lg shadow-pink-500/20">
              <Sparkles className="w-4 h-4 text-pink-600 dark:text-pink-400 animate-spin" />
              <span className="text-sm text-pink-600 dark:text-pink-400 font-bold">
                Next-Gen AI Magic ✨
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-gray-900 dark:text-white">
              Transform Your Business with{" "}
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent animate-pulse">
                AI Innovation
              </span>
              <Zap className="inline-block w-12 h-12 md:w-16 md:h-16 text-yellow-400 ml-2 animate-bounce" />
            </h1>

            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
              We help businesses harness the power of artificial intelligence to
              automate processes, gain insights, and drive growth. Experience the
              future of technology today! 🚀
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 text-white text-lg px-8 font-bold shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all hover:scale-105 border-2 border-white/20"
              >
                Start Your AI Journey
                <ArrowRight className="ml-2 w-5 h-5 animate-pulse" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 font-bold border-2 border-purple-500 dark:border-purple-400 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 hover:scale-105 transition-all">
                Watch Demo 🎬
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-pink-200 dark:border-pink-500/30 shadow-lg hover:scale-105 transition-all">
                <div className="text-3xl font-black bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">500+</div>
                <div className="text-sm text-gray-700 dark:text-gray-300 font-bold">Projects ⚡</div>
              </div>
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-purple-200 dark:border-purple-500/30 shadow-lg hover:scale-105 transition-all">
                <div className="text-3xl font-black bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">98%</div>
                <div className="text-sm text-gray-700 dark:text-gray-300 font-bold">Happy Clients 💖</div>
              </div>
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-cyan-200 dark:border-cyan-500/30 shadow-lg hover:scale-105 transition-all">
                <div className="text-3xl font-black bg-gradient-to-r from-cyan-500 to-pink-500 bg-clip-text text-transparent">50+</div>
                <div className="text-sm text-gray-700 dark:text-gray-300 font-bold">AI Experts 🧠</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/30 border-4 border-white dark:border-purple-500/30 transform hover:rotate-2 transition-transform duration-300">
              <ImageWithFallback
                src="/public/assets/images/ChatGPT Image Jan 21 2026 from Anime Aesthetic App.png"
                alt="AI Technology"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-600/30 via-purple-600/30 to-cyan-600/30"></div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-green-400 to-emerald-500 dark:from-green-500 dark:to-emerald-600 rounded-2xl shadow-2xl shadow-green-500/50 p-4 max-w-[200px] border-4 border-white dark:border-green-300 transform hover:rotate-3 transition-transform animate-bounce">
              <div className="text-sm text-white font-bold">AI Accuracy 🎯</div>
              <div className="text-3xl font-black text-white">99.8%</div>
            </div>
            <div className="absolute -top-6 -right-6 bg-gradient-to-br from-blue-400 to-cyan-500 dark:from-blue-500 dark:to-cyan-600 rounded-2xl shadow-2xl shadow-blue-500/50 p-4 max-w-[200px] border-4 border-white dark:border-blue-300 transform hover:-rotate-3 transition-transform animate-bounce delay-150">
              <div className="text-sm text-white font-bold">Speed ⚡</div>
              <div className="text-3xl font-black text-white">10x Faster</div>
            </div>
            
            {/* Anime sparkles */}
            <Star className="absolute top-1/4 -left-4 w-8 h-8 text-yellow-400 fill-yellow-400 animate-ping" />
            <Star className="absolute bottom-1/4 -right-4 w-6 h-6 text-pink-400 fill-pink-400 animate-ping delay-300" />
          </div>
        </div>
      </div>
    </section>
  );
}