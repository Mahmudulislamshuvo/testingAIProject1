import React from 'react';
import { Award, Users, Clock, Star } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, label: 'Years Experience', value: '10+' },
    { icon: Users, label: 'Happy Clients', value: '500+' },
    { icon: Clock, label: 'Hours Tattooing', value: '2000+' },
    { icon: Star, label: 'Rating', value: '4.9/5' }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">
              MASTER OF THE CRAFT
            </h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              With over a decade of experience in the tattoo industry, I specialize in creating unique, 
              personalized artwork that tells your story. From traditional designs to contemporary 
              masterpieces, every tattoo is crafted with precision, passion, and artistic vision.
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed">
              My work spans multiple styles including traditional, realism, black and grey, Japanese-inspired 
              designs, and geometric patterns. Each piece is carefully planned and executed to ensure the 
              highest quality and lasting beauty.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="w-8 h-8 text-white mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1655069482742-aab028b09fb7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwyfHx0YXR0b28lMjBhcnR3b3JrfGVufDB8fHx8MTc1OTc0NDc4OHww&ixlib=rb-4.1.0&q=85"
                alt="Artist at work"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 backdrop-blur-sm border border-white/20"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/5 backdrop-blur-sm border border-white/10"></div>
          </div>
        </div>

        {/* Process */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            MY PROCESS
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-black font-bold text-xl">1</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">CONSULTATION</h4>
              <p className="text-gray-300">
                We discuss your vision, style preferences, and design ideas to create the perfect concept.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-black font-bold text-xl">2</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">DESIGN</h4>
              <p className="text-gray-300">
                I create a custom design tailored to your body and preferences, with revisions until perfect.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-black font-bold text-xl">3</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">EXECUTION</h4>
              <p className="text-gray-300">
                Professional tattooing in a clean, comfortable environment with attention to every detail.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;