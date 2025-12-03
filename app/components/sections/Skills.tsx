export default function SkillsSection() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["Next.js", "JavaScript", "HTML/CSS", "Tailwind CSS"]
    },
    {
      category: "Tools & Others",
      skills: ["VS Code", "Figma", "Git", "Agile/Scrum"]
    },
    {
      category: "Soft Skills",
      skills: ["Problem Solving", "Communication", "Teamwork", "Time Management"]
    }
  ];

  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold mb-12 text-gray-900 text-center">Skills</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map((category, catIndex) => (
          <div 
            key={catIndex} 
            className="bg-gray-50 rounded-lg p-6 border border-gray-200"
          >
            <h3 className="text-xl font-bold mb-6 text-gray-800">
              {category.category}
            </h3>
            
            <div className="space-y-3">
              {category.skills.map((skill, skillIndex) => (
                <div 
                  key={skillIndex}
                  className="flex items-center justify-between p-3 bg-white rounded border border-gray-100"
                >
                  <span className="text-gray-700 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}