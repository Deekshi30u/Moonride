import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  Leaf, 
  Users, 
  Award, 
  Globe, 
  TrendingUp,
  Shield,
  Clock,
  Star,
  CheckCircle
} from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-green-600" />,
      title: 'Electric Power',
      description: 'Zero-emission electric tractors powered by advanced battery technology'
    },
    {
      icon: <Leaf className="h-8 w-8 text-green-600" />,
      title: 'Eco-Friendly',
      description: 'Sustainable farming solutions that protect our environment'
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: 'High Performance',
      description: 'Superior power and efficiency compared to traditional tractors'
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: 'Reliable',
      description: 'Built with cutting-edge technology for maximum durability'
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Farmers' },
    { number: '1000+', label: 'Tractors Sold' },
    { number: '50+', label: 'Cities Covered' },
    { number: '24/7', label: 'Support' }
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
      description: 'Visionary leader with 15+ years in agricultural technology'
    },
    {
      name: 'Priya Sharma',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
      description: 'Expert in electric vehicle technology and battery systems'
    },
    {
      name: 'Amit Patel',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
      description: 'Specialist in agricultural operations and customer success'
    }
  ];

  const values = [
    {
      icon: <Globe className="h-6 w-6" />,
      title: 'Sustainability',
      description: 'Committed to environmental protection and sustainable farming practices'
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: 'Community',
      description: 'Supporting farmers and building stronger agricultural communities'
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: 'Excellence',
      description: 'Delivering the highest quality products and services'
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Innovation',
      description: 'Continuously innovating to meet evolving farming needs'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 to-green-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About Moonride EV
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Revolutionizing Indian agriculture with cutting-edge electric tractor technology
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/products"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Explore Products
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              At Moonride EV, we're on a mission to transform Indian agriculture by providing 
              sustainable, efficient, and affordable electric tractor solutions. We believe that 
              the future of farming lies in clean energy technology that benefits both farmers 
              and the environment.
            </p>
            <p className="text-lg text-gray-600">
              Our electric tractors are designed specifically for Indian farming conditions, 
              offering superior performance, lower operating costs, and zero emissions. 
              We're committed to empowering farmers with the tools they need to succeed 
              while protecting our planet for future generations.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Moonride EV?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our electric tractors offer numerous advantages over traditional diesel tractors
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate individuals driving innovation in agricultural technology
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-green-600 font-medium mb-2">
                  {member.role}
                </p>
                <p className="text-gray-600">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-green-600 mr-3">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {value.title}
                  </h3>
                </div>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Join the Electric Revolution?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience the future of farming with Moonride EV's electric tractors
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/products"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              View Products
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
