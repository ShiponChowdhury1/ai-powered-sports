import Image from "next/image";

export default function SportsSupported() {
  const sports = [
    {
      icon: "⛳",
      name: "Golf",
      description: "Swing, Setup Analysis & Putting Techniques"
    },
    {
      icon: "🏀",
      name: "Basketball",
      description: "Shooting Form, Consistency and Rebounding"
    },
    {
      icon: "⚽",
      name: "Football",
      description: "Passing, Shooting, Dribbling and Control Mechanics"
    },
    {
      icon: "🎾",
      name: "Tennis",
      description: "Serve & ground stroke Techniques"
    },
    {
      icon: "🥊",
      name: "Boxing",
      description: "Offensive & Defensive Punching"
    },
    {
      icon: "🏃",
      name: "Tennis",
      description: "Track and Field"
    },
    {
      icon: "🏋️",
      name: "Gym",
      description: "Exercise Safety and Properly"
    },
    {
      icon: "🏒",
      name: "Ice Hockey",
      description: "Agility and Shooting Techniques"
    }
  ];

  return (
    <section id="sports" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sports Supported
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Choose your sport for each upload — the app remembers your last selection
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sports.map((sport, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-[#0F744F] hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-50 transition-colors text-2xl">
                {sport.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{sport.name}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                {sport.description}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-400 text-sm mt-8">
          More sports coming soon — request yours when you join the waitlist!
        </p>
      </div>
    </section>
  );
}
