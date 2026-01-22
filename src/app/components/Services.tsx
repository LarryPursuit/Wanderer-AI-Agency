import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Brain, Zap, BarChart3, Bot, Shield, Workflow } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Custom ML models tailored to your business needs, from predictive analytics to deep learning solutions.",
    gradient: "from-pink-500 to-rose-500",
    emoji: "🧠",
  },
  {
    icon: Bot,
    title: "AI Chatbots",
    description: "Intelligent conversational agents that provide 24/7 customer support and enhance user engagement.",
    gradient: "from-purple-500 to-indigo-500",
    emoji: "🤖",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Transform raw data into actionable insights with advanced AI-powered analytics and visualization.",
    gradient: "from-orange-500 to-amber-500",
    emoji: "📊",
  },
  {
    icon: Zap,
    title: "Process Automation",
    description: "Streamline operations and reduce costs with intelligent automation of repetitive tasks.",
    gradient: "from-green-500 to-emerald-500",
    emoji: "⚡",
  },
  {
    icon: Shield,
    title: "AI Security",
    description: "Protect your business with AI-driven threat detection and cybersecurity solutions.",
    gradient: "from-blue-500 to-cyan-500",
    emoji: "🛡️",
  },
  {
    icon: Workflow,
    title: "Custom AI Solutions",
    description: "Bespoke AI systems designed specifically for your unique business challenges and goals.",
    gradient: "from-fuchsia-500 to-pink-500",
    emoji: "✨",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Anime background pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ec4899' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 rounded-full mb-4 border-2 border-pink-300 dark:border-pink-500/50 shadow-lg animate-bounce">
            <span className="text-sm font-black text-pink-600 dark:text-pink-400">OUR SERVICES 🌟</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-gray-900 dark:text-white">
            AI Solutions for{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Every Need
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto font-medium">
            From machine learning to automation, we offer comprehensive AI services
            to transform your business operations! 🚀
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="border-2 border-purple-200 dark:border-purple-500/30 shadow-xl hover:shadow-2xl transition-all duration-300 bg-white dark:bg-gray-800 hover:scale-105 hover:-rotate-1 group overflow-hidden relative"
              >
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-purple-500/5 dark:from-pink-500/10 dark:to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-shadow transform group-hover:rotate-12 group-hover:scale-110 transition-transform border-2 border-white dark:border-gray-700`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-4xl group-hover:animate-bounce">{service.emoji}</span>
                  </div>
                  <CardTitle className="text-xl font-black text-gray-900 dark:text-white">{service.title}</CardTitle>
                  <CardDescription className="text-base text-gray-600 dark:text-gray-300 font-medium">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}