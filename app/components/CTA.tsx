export default function CTA() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-green-50 text-[#0F744F] px-4 py-2 rounded-full text-sm font-medium mb-8">
          <span className="w-2 h-2 bg-[#0F744F] rounded-full"></span>
          Limited Early Access
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Be the First to Try<br />Sports Coach
        </h2>
        <p className="text-gray-600 mb-8 max-w-lg mx-auto">
          Join our waitlist and get exclusive early access when we launch. Limited spots available.
        </p>

        {/* Email Form */}
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F744F] focus:border-transparent"
          />
          <button className="bg-[#0F744F] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#0a5a3d] transition-colors whitespace-nowrap">
            Subscribe
          </button>
        </div>
        <p className="text-xs text-gray-400">
          A site respect your privacy. No spam, ever. Only launch updates and early access info.
        </p>
      </div>
    </section>
  );
}
