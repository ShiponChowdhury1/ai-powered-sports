import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-white via-green-50/30 to-orange-50/20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-3 h-3 bg-[#0F744F] rounded-full opacity-60"></div>
      <div className="absolute top-40 left-20 w-2 h-2 bg-orange-400 rounded-full opacity-60"></div>
      <div className="absolute bottom-40 left-16 w-4 h-4 bg-[#0F744F] rounded-full opacity-40"></div>
      <div className="absolute top-32 right-1/3 w-2 h-2 bg-orange-300 rounded-full opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Mait Club - A Coach in your Pocket
            </h1>
            <p className="text-lg text-gray-600">
              Upload. Get AI Feedback. Train Smarter.
            </p>
            <p className="text-gray-500 max-w-md">
              Upload a short video clip and get instant AI-powered feedback along with a personalized training plan.
            </p>

            {/* Email Subscription */}
            <div className="pt-4">
              <p className="text-sm font-semibold text-gray-900 mb-3">Become a Foundation Member</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F744F] focus:border-transparent"
                />
                <button className="bg-[#0F744F] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#0a5a3d] transition-colors whitespace-nowrap">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2">No spam. Only launch updates.</p>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <Image
                src="/hero/hero.png"
                alt="Mait Club App"
                width={500}
                height={600}
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
