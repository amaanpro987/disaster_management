import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Shield, 
  Users, 
  Target, 
  Award,
  Zap,
  Globe,
  BookOpen,
  AlertTriangle,
  ChevronRight,
  Play,
  Frown,
  Meh,
  BrainCircuit,
  Dice5,
  BarChart,
  LifeBuoy,
  Eye,
  Bot,
  Mic,
  CheckCircle,
  Sparkles,
  Heart
} from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="relative px-4 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-40 h-40 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-75"></div>
          <div className="absolute bottom-20 left-20 w-36 h-36 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-150"></div>
          <div className="absolute top-60 right-20 w-28 h-28 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse delay-300" style={{backgroundColor: '#EFC3CA'}}></div>
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 px-6 py-3 rounded-full text-sm font-medium mb-6 shadow-lg backdrop-blur-sm border border-blue-200">
              <Shield className="w-4 h-4" />
              <Sparkles className="w-4 h-4 text-orange-500" />
              PrepareEd: For a Resilient India
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
              Disaster Preparedness &<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 animate-pulse">
                Response Education System
              </span>
            </h1>
            <p className="text-2xl text-gray-700 mb-12 max-w-3xl mx-auto font-semibold">
              🚨 Be Ready. 🛡️ Stay Safe. 💝 Save Lives.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link to={createPageUrl("StudentDashboard")}>
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-10 py-5 text-lg rounded-2xl shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300">
                <Play className="w-5 h-5 mr-2" />
                Start Learning
                <Sparkles className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to={createPageUrl("AdminDashboard")}>
              <Button variant="outline" size="lg" className="border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 px-10 py-5 text-lg rounded-2xl shadow-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300" style={{"--hover-bg": "#EFC3CA22"}}>
                <Shield className="w-5 h-5 mr-2" />
                Admin Login
              </Button>
            </Link>
          </div>

          {/* Feature Preview Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl hover:shadow-blue-500/20 transform hover:scale-105 transition-all duration-300 rounded-3xl">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gray-800">Interactive Modules</h3>
                <p className="text-gray-600">Learn through engaging, gamified disaster preparedness modules</p>
              </CardContent>
            </Card>
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl hover:shadow-green-500/20 transform hover:scale-105 transition-all duration-300 rounded-3xl">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gray-800">Virtual Drills</h3>
                <p className="text-gray-600">Practice emergency responses in safe, simulated environments</p>
              </CardContent>
            </Card>
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl hover:shadow-orange-500/20 transform hover:scale-105 transition-all duration-300 rounded-3xl">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <AlertTriangle className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gray-800">Real-time Alerts</h3>
                <p className="text-gray-600">Receive regional disaster alerts and emergency notifications</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Problem We Noticed Section */}
      <section className="py-20 px-4" style={{backgroundColor: '#EFC3CA22'}}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              The Problem We Noticed 🚨
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Current disaster preparedness methods in schools are often outdated, unengaging, and fail to build real-world resilience.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200 shadow-xl hover:shadow-red-500/20 transform hover:scale-105 transition-all duration-300 rounded-3xl">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg">
                  <Frown className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-bold text-2xl mb-4 text-red-800">Panic & Fear</h3>
                <p className="text-red-700 leading-relaxed">Lack of practical knowledge leads to fear and inaction during real emergencies.</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 shadow-xl hover:shadow-yellow-500/20 transform hover:scale-105 transition-all duration-300 rounded-3xl">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg">
                  <Meh className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-bold text-2xl mb-4 text-yellow-800">Boring Drills</h3>
                <p className="text-yellow-700 leading-relaxed">Traditional drills are repetitive and don't engage students effectively.</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-xl hover:shadow-blue-500/20 transform hover:scale-105 transition-all duration-300 rounded-3xl">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg">
                  <BrainCircuit className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-bold text-2xl mb-4 text-blue-800">No Awareness</h3>
                <p className="text-blue-700 leading-relaxed">Students are unaware of specific risks in their region and how to respond.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Solution Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 via-purple-50 to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Innovative Solution ✨
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A multi-faceted platform leveraging modern technology to create a truly engaging and effective disaster preparedness ecosystem.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Dice5, title: 'Gamified Drills', desc: 'Interactive, score-based drills for engaging learning.', color: 'from-purple-500 to-purple-600' },
              { icon: Bot, title: 'AI Regional Content', desc: 'AI-powered content tailored to local disaster risks.', color: 'from-blue-500 to-blue-600' },
              { icon: Eye, title: 'AR Simulation', desc: 'Augmented Reality drills to visualize real-world scenarios.', color: 'from-green-500 to-green-600' },
              { icon: BarChart, title: 'Preparedness Dashboard', desc: 'Analytics for schools to track readiness scores.', color: 'from-orange-500 to-orange-600' },
              { icon: LifeBuoy, title: 'SOS Hub', desc: 'Centralized hub for emergency alerts and contacts.', color: 'from-red-500 to-red-600' },
              { icon: AlertTriangle, title: 'Panic Detection', desc: 'AI-based system to identify distress signals (future scope).', color: 'from-pink-500 to-pink-600' },
              { icon: Users, title: 'Crowdsourcing', desc: 'Real-time incident reporting from the community.', color: 'from-indigo-500 to-indigo-600' },
              { icon: Mic, title: 'Voice Training', desc: 'Voice-command based drills for hands-free practice.', color: 'from-teal-500 to-teal-600' },
            ].map((item, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-3xl group">
                <CardContent className="p-6">
                  <div className={`w-14 h-14 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-3 text-gray-800">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expected Outcomes */}
      <section className="py-20 px-4" style={{backgroundColor: '#EFC3CA33'}}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Expected Outcomes 🎯
            </h2>
          </div>
          <div className="space-y-6">
            {[
              "Increased student engagement in disaster drills.",
              "Improved knowledge retention of safety procedures.",
              "Measurable increase in school's overall preparedness index.",
              "Faster, more coordinated emergency response.",
              "Empowered students who act as community safety ambassadors."
            ].map((outcome, index) => (
              <Card key={index} className="bg-gradient-to-r from-green-50 to-green-100 border-green-200 shadow-lg hover:shadow-green-500/20 transform hover:scale-105 transition-all duration-300 rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-lg">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-lg text-gray-800 font-medium leading-relaxed">{outcome}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stakeholders Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-12">
            Our Stakeholders 🤝
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { name: 'Students', img: 'https://i.pravatar.cc/150?img=11', color: 'from-blue-400 to-blue-600' },
              { name: 'Teachers', img: 'https://i.pravatar.cc/150?img=32', color: 'from-green-400 to-green-600' },
              { name: 'Parents', img: 'https://i.pravatar.cc/150?img=5', color: 'from-purple-400 to-purple-600' },
              { name: 'Government', img: 'https://i.pravatar.cc/150?img=3', color: 'from-orange-400 to-orange-600' }
            ].map((stakeholder, index) => (
              <div key={stakeholder.name} className="group">
                <div className="relative mb-4">
                  <div className={`absolute inset-0 bg-gradient-to-r ${stakeholder.color} rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300`}></div>
                  <img 
                    src={stakeholder.img} 
                    alt={stakeholder.name} 
                    className="relative w-24 h-24 rounded-full mx-auto shadow-2xl border-4 border-white transform group-hover:scale-110 transition-transform duration-300" 
                  />
                </div>
                <h3 className="font-bold text-xl text-gray-800">{stakeholder.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/20"></div>
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute top-10 right-20 w-32 h-32 rounded-full blur-2xl" style={{backgroundColor: '#EFC3CA44'}}></div>
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Join Us in Building a More Resilient India 🇮🇳
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to={createPageUrl("StudentDashboard")}>
              <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100 px-10 py-5 text-lg rounded-2xl shadow-2xl hover:shadow-white/25 transform hover:scale-105 transition-all duration-300" style={{"--hover-bg": "#EFC3CA"}}>
                <Heart className="w-5 h-5 mr-2 text-red-500" />
                Start Your Journey
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}