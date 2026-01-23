import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { CheckCircle2, Sparkles } from "lucide-react";

const features = [
  "Scalable AI infrastructure 🚀",
  "Real-time data processing ⚡",
  "Enterprise-grade security 🛡️",
  "24/7 technical support 💬",
  "Custom model training 🧠",
  "Seamless integration ✨",
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50 dark:from-gray-800 dark:via-purple-900/20 dark:to-cyan-900/20 relative overflow-hidden">
      {/* Anime floating elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-pink-300/20 dark:bg-pink-500/20 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-10 left-10 w-40 h-40 bg-purple-300/20 dark:bg-purple-500/20 rounded-full blur-2xl animate-pulse delay-300"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/30 border-4 border-white dark:border-purple-500/30 transform group-hover:-rotate-2 transition-transform duration-300">
              <ImageWithFallback
                src="/public/assets/images/Anime Aesthetic App.png"
                alt="AI Automation"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20"></div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 text-6xl animate-spin-slow">⭐</div>
            <div className="absolute -bottom-6 -left-6 text-5xl animate-bounce">💫</div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-full mb-4 border-2 border-purple-300 dark:border-purple-500/50 shadow-lg">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 animate-spin" />
              <span className="text-sm font-black text-purple-600 dark:text-purple-400">WHY CHOOSE US ✨</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">
              Built for{" "}
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                Performance
              </span>{" "}
              and{" "}
              <span className="bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Scale
              </span>
            </h2>

            <p className="text-xl text-gray-600 dark:text-gray-300 font-medium">
              Our AI solutions are designed to grow with your business, delivering
              consistent results and exceptional performance at any scale! 🌟
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-3 border-2 border-purple-200 dark:border-purple-500/30 shadow-lg hover:scale-105 transition-all group">
                  <CheckCircle2 className="w-6 h-6 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5 group-hover:animate-bounce" />
                  <span className="text-gray-700 dark:text-gray-300 font-bold">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-cyan-100 dark:from-pink-900/30 dark:via-purple-900/30 dark:to-cyan-900/30 rounded-2xl p-6 border-2 border-pink-300 dark:border-pink-500/50 shadow-xl hover:shadow-2xl transition-all hover:scale-105 group">
                <div className="flex items-start gap-4">
                  <div className="text-5xl group-hover:animate-bounce">🚀</div>
                  <div>
                    <h3 className="font-black text-xl mb-2 text-gray-900 dark:text-white">
                      Fast Implementation
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">
                      Get your AI solution up and running in weeks, not months.
                      Our proven methodology ensures rapid deployment without
                      compromising quality! ⚡
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}