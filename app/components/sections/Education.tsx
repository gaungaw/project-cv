export default function EducationSection() {
  const education = [
    {
      degree: "Bachelor of Mechanical Engineering",
      institution: "Syiah Kuala University",
      period: "2017 - 2023",
      gpa: "3.14/4.0",
      description: "Focus on Energy Conversion Study"
    },
    {
      degree: "High School Diploma",
      institution: "SMA Negeri 3 Kota Sukabumi",
      period: "2014 - 2017",
      description: "Science Major"
    }
  ];

  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold mb-12 text-gray-900 dark:text-white text-center">Education</h2>
      
      <div className="relative">
        {/* Garis vertikal di tengah */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-800 dark:bg-gray-300"></div>
        
        <div className="space-y-24">
          {education.map((edu, index) => (
            <div key={index} className="relative h-32">
              
              {/* Content - kiri/kanan */}
              <div className={`absolute top-0 ${
                index % 2 === 0 ? 'right-1/2 mr-12' : 'left-1/2 ml-12'
              }`}>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md dark:shadow-gray-900/50 max-w-xs transition-all duration-300 hover:scale-105 hover:shadow-xl dark:hover:shadow-gray-800/70">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{edu.degree}</h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300">{edu.institution}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{edu.period}</p>
                  
                  {edu.gpa && (
                    <p className="mt-2 text-gray-700 dark:text-gray-300">
                      <span className="font-medium">GPA:</span> {edu.gpa}
                    </p>
                  )}
                  
                  {edu.description && (
                    <p className="mt-3 text-gray-600 dark:text-gray-400">{edu.description}</p>
                  )}
                </div>
              </div>
              
              {/* Timeline dot */}
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 
                            w-6 h-6 bg-gray-500 dark:bg-gray-400 rounded-full border-4 border-white dark:border-gray-900 z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}