import Image from "next/image";

export default function KeyFeatures() {
  const features = [
    {
      icon: "/features/analysis.svg",
      title: "AI Performance Score",
      description: "Get an instant, pro-grade performance score out of 100 every time you train, giving you a clear benchmark for your progress."
    },
    {
      icon: "/features/Icon (7).svg",
      title: "Frame-by-Frame Analysis",
      description: "Our AI dissects your movement frame by frame, pinpointing the microscopic flaws in your mechanics that the human eye misses. It's like having a high speed lab in your pocket."
    },
    {
      icon: "/features/plan.svg",
      title: "Personalized Training Plan",
      description: "No more generic YouTube tutorials. Mait Club builds a dynamic training plan specifically for your sport, serving up the exact drills you need to turn your biggest weaknesses into your greatest strengths."
    },
    {
      icon: "/features/weekly.svg",
      title: "Weekly Progress Tracking",
      description: "Watch your improvement from session to session. Track your 'first attempts', monitor your rising averages, and see exactly how you did the work than you were last month."
    },
    {
      icon: "/features/zoom.svg",
      title: "Instant Video Access",
      description: "Never lose a breakthrough moment again. Instantly access your full library of past performances to see how far you've come and stay connected to your progress wherever you go."
    },
    {
      icon: "/features/man.svg",
      title: "Compare Performance",
      description: "Overlay your video directly against a professional's to see exactly where your angles, timing, and efficiency differ. It's the ultimate visual roadmap to elite technique."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Key Features
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need to take your athletic performance to the next level
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={24}
                  height={24}
                  className="text-[#0F744F]"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
