import { Card, CardContent } from "@/app/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechCorp",
    content: "The AI solutions provided by this agency have completely transformed our operations. We've seen a 300% increase in efficiency and significant cost savings.",
    rating: 5,
    avatar: "SJ",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    name: "Michael Chen",
    role: "CTO, DataFlow",
    content: "Exceptional service and cutting-edge technology. The team's expertise in machine learning helped us unlock insights we never knew existed in our data.",
    rating: 5,
    avatar: "MC",
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    name: "Emily Rodriguez",
    role: "Director, InnovateNow",
    content: "From consultation to implementation, the entire process was smooth and professional. Their AI chatbot has revolutionized our customer support.",
    rating: 5,
    avatar: "ER",
    gradient: "from-cyan-500 to-blue-500",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Anime decorative elements */}
      <div className="absolute top-20 left-1/4 text-pink-300/30 dark:text-pink-500/20 text-8xl">★</div>
      <div className="absolute bottom-20 right-1/4 text-purple-300/30 dark:text-purple-500/20 text-7xl rotate-45">◆</div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-full mb-4 border-2 border-green-300 dark:border-green-500/50 shadow-lg animate-bounce">
            <span className="text-sm font-black text-green-600 dark:text-green-400">TESTIMONIALS 💬</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-gray-900 dark:text-white">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Industry Leaders
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto font-medium">
            Don't just take our word for it. Hear from businesses that have
            transformed their operations with our AI solutions! 🌟
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 border-purple-200 dark:border-purple-500/30 shadow-xl hover:shadow-2xl transition-all bg-white dark:bg-gray-800 hover:scale-105 hover:rotate-1 group overflow-hidden relative">
              {/* Animated gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
              
              <CardContent className="pt-6 relative">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 group-hover:animate-spin" style={{ animationDelay: `${i * 100}ms` }} />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed font-medium">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-black text-lg shadow-lg group-hover:shadow-2xl transition-all group-hover:rotate-12 border-2 border-white dark:border-gray-700`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-black text-gray-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 font-bold">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}