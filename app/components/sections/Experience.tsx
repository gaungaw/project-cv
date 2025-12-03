
export default function ExperienceSection() {
  const experiences = [
    {
      position: "Product Manager Intern",
      company: "Braga Technologies",
      period: "2025 - Present",
      location: "Bandung, Indonesia",
      responsibilities: [
        "Project SEERI : Remote Sensing roof class clasification using Google Earth Engine",
        "Developed responsive web applications using React and Next.js",
      ]
    },
  ];

  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold mb-8 text-gray-900">Work Experience</h2>
      
      <div className="space-y-10">
        {experiences.map((exp, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                <p className="text-lg text-blue-600">{exp.company}</p>
              </div>
              <div className="mt-2 md:mt-0">
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                  {exp.period}
                </span>
              </div>
            </div>
            
            <p className="text-gray-600 mb-4">📍 {exp.location}</p>
            
            <ul className="space-y-2">
              {exp.responsibilities.map((resp, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span className="text-gray-700">{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}