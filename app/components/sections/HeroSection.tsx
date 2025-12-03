import Image from 'next/image';

export default function HeroSection() {
  return (
    <div className="relative h-full">
      <div className="absolute top-0 left-0 right-0 h-full bg-stone-300 dark:bg-stone-700 -z-10 rounded-tl-3xl rounded-bl-3xl" />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Image */}
          <div className="lg:w-1/2">
            <div className="relative h-64 lg:h-96">
              <Image
                src="/image/profil.jpg"
                alt="Profile"
                fill
                className="rounded-lg object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
          
          {/* Text - styling original */}
          <div className="lg:w-1/2 flex flex-col justify-center py-4 lg:py-8">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Gaung
              <br/>
              Adli Wicaksana
            </h1>
            
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 font-medium">
              Product Manager Intern, Braga Technologies
            </p>
            
            <div className="text-gray-700 dark:text-gray-300 space-y-4 text-lg leading-relaxed">
              <p>
                Im a paragraph. Click here to add your own text and edit me. Im a great place 
                for you to tell a story and let your users know a little more about you.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veniam omnis beatae 
                expedita necessitatibus fugiat quam dolor totam exercitationem cumque.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}