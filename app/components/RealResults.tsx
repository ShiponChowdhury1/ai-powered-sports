export default function RealResults() {
  const testimonials = [
    {
      number: "1",
      quote: "After just one month on Mait Club I dropped my handicap by 4 shots in a month. I've been playing golf for 20 years and never had this much improvement.",
      name: "John Mitchell",
      sport: "Golf",
      color: "bg-[#0F744F]"
    },
    {
      number: "2",
      quote: "I'm finally starting to beat some of my teammates at our social basketball nights, they think I've been getting secret 1 on 1 coaching.",
      name: "Jane Rodriguez",
      sport: "Basketball",
      color: "bg-[#0F744F]"
    },
    {
      number: "3",
      quote: "I played my first tournament since joining Mait Club and I have never felt more confident in my technique and play.",
      name: "Marcus Chen",
      sport: "Tennis",
      color: "bg-[#0F744F]"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Real Results
          </h2>
          <p className="text-gray-600">
            Join athletes who are already improving their game
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative"
            >
              {/* Number badge */}
              <div className={`absolute -top-3 -left-3 w-10 h-10 ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold shadow-lg`}>
                {testimonial.number}
              </div>

              {/* Quote icon */}
              <div className="text-gray-200 mb-4">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-gray-100 pt-4">
                <p className="font-semibold text-[#0F744F] text-sm">{testimonial.name}</p>
                <p className="text-gray-400 text-xs">{testimonial.sport}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
