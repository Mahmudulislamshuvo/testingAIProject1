import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Instagram, Facebook } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    tattooType: ''
  });
  const { toast } = useToast();

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Message Sent!",
      description: "Thank you for your inquiry. I'll get back to you within 24 hours.",
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      tattooType: ''
    });
  };

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            GET IN TOUCH
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Ready to start your tattoo journey? Let's discuss your ideas and bring your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">
              VISIT THE STUDIO
            </h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-white mt-1 mr-4 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">Studio Location</div>
                  <div className="text-gray-300">123 Ink Street, Art District<br />Creative City, ST 12345</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-white mt-1 mr-4 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">Phone</div>
                  <div className="text-gray-300">(555) 123-TATT</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-white mt-1 mr-4 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">Email</div>
                  <div className="text-gray-300">hello@inkmaster.com</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock className="w-6 h-6 text-white mt-1 mr-4 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">Hours</div>
                  <div className="text-gray-300">
                    Mon-Sat: 10am-8pm<br />
                    Sunday: By appointment only
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Follow My Work</h4>
              <div className="flex space-x-4">
                <a href="#" className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors">
                  <Instagram className="w-6 h-6 text-white" />
                </a>
                <a href="#" className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors">
                  <Facebook className="w-6 h-6 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-900 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-white mb-6">
              BOOK CONSULTATION
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded focus:border-white focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded focus:border-white focus:outline-none transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded focus:border-white focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Tattoo Type
                </label>
                <select
                  name="tattooType"
                  value={formData.tattooType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded focus:border-white focus:outline-none transition-colors"
                >
                  <option value="">Select style...</option>
                  <option value="traditional">Traditional</option>
                  <option value="realism">Realism</option>
                  <option value="blackandgrey">Black and Grey</option>
                  <option value="color">Color</option>
                  <option value="japanese">Japanese Inspired</option>
                  <option value="geometric">Geometric</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded focus:border-white focus:outline-none transition-colors resize-vertical"
                  placeholder="Tell me about your tattoo idea, size, placement, and any reference images you have..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full flex items-center justify-center px-6 py-4 bg-white text-black font-bold hover:bg-gray-200 transition-colors"
              >
                <Send className="mr-2" size={20} />
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;