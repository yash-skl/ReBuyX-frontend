"use client";

export default function Work() {
  const steps = [
    {
      id: 1,
      title: "Check Price",
      desc: "Select your device & tell us about its condition to get the best price instantly.",
      icon: "📱",
    },
    {
      id: 2,
      title: "Schedule Pickup",
      desc: "Book a free pickup at your convenience from your home or office.",
      icon: "🚚",
    },
    {
      id: 3,
      title: "Get Paid",
      desc: "Get instant payment as soon as our executive picks up your device.",
      icon: "💰",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-black">
          How ReBuyX Works
        </h2>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition"
            >
              
              {/* Icon */}
              <div className="text-4xl mb-4">{step.icon}</div>

              {/* Number */}
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white mx-auto mb-3">
                {step.id}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}