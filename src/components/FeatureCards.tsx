interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  number: string;
}

const FeatureCard = ({ icon, title, description, number }: FeatureCardProps) => {
  return (
    <div className="bg-blue-50 p-8 rounded-xl relative overflow-hidden group hover:shadow-lg transition-all duration-300">
      {/* Background Number */}
      <div className="absolute top-4 right-4 text-6xl font-bold text-blue-100 opacity-50">
        {number}
      </div>
      
      {/* Icon */}
      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white mb-6 relative z-10">
        {icon}
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const FeatureCards = () => {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
        </svg>
      ),
      title: "Save your money",
      description: "Get the best insurance rates with our competitive pricing and flexible payment options designed to fit your budget.",
      number: "01"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
        </svg>
      ),
      title: "Get free quote",
      description: "Receive a personalized insurance quote in minutes with our easy-to-use online platform. No obligation, completely free.",
      number: "02"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      ),
      title: "Fast & reliable",
      description: "Experience quick claim processing and reliable customer service with our dedicated team of insurance professionals.",
      number: "03"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              number={feature.number}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
