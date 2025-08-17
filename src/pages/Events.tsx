import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Trophy, Code, Presentation } from 'lucide-react';

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Dynamics DSA Hackathon",
      date: "July 15, 2025",
      type: "Hackathon",
      description: "A 48-hour coding marathon focused on Data Structures and Algorithms. Teams compete to solve complex algorithmic challenges.",
      image: "/placeholder.svg",
      participants: "50+ participants",
      prizes: "₹25,000 prize pool",
      status: "upcoming"
    },
    {
      id: 2,
      title: "Web Development Workshop",
      date: "June 28, 2025",
      type: "Workshop",
      description: "Comprehensive workshop covering modern web development with React, Node.js, and deployment strategies.",
      image: "/placeholder.svg",
      participants: "30+ participants",
      prizes: "Certificates",
      status: "upcoming"
    },
    {
      id: 3,
      title: "Code Debug Challenge",
      date: "May 20, 2025",
      type: "Competition",
      description: "Test your debugging skills in this intensive competition. Find and fix bugs in various programming languages.",
      image: "/placeholder.svg",
      participants: "40+ participants",
      prizes: "Tech goodies",
      status: "completed"
    },
    {
      id: 4,
      title: "AI/ML Speaker Session",
      date: "April 15, 2025",
      type: "Speaker Session",
      description: "Industry expert session on Machine Learning trends and career opportunities in AI.",
      image: "/placeholder.svg",
      participants: "80+ attendees",
      prizes: "Networking",
      status: "completed"
    },
    {
      id: 5,
      title: "Open Source Contribution Drive",
      date: "March 10, 2025",
      type: "Workshop",
      description: "Learn how to contribute to open source projects. Git, GitHub, and collaboration best practices.",
      image: "/placeholder.svg",
      participants: "25+ participants",
      prizes: "GitHub swag",
      status: "completed"
    },
    {
      id: 6,
      title: "Competitive Programming Bootcamp",
      date: "February 28, 2025",
      type: "Bootcamp",
      description: "Intensive training on competitive programming techniques, algorithms, and problem-solving strategies.",
      image: "/placeholder.svg",
      participants: "35+ participants",
      prizes: "Certificates & Books",
      status: "completed"
    }
  ];

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'Hackathon':
        return <Code className="h-5 w-5" />;
      case 'Workshop':
        return <Presentation className="h-5 w-5" />;
      case 'Competition':
        return <Trophy className="h-5 w-5" />;
      case 'Speaker Session':
        return <Users className="h-5 w-5" />;
      case 'Bootcamp':
        return <Code className="h-5 w-5" />;
      default:
        return <Calendar className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'upcoming' ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground';
  };

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Events</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            From hackathons to workshops, we host events that challenge, educate, and inspire our community.
          </p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <Card 
                key={event.id} 
                className="overflow-hidden hover-scale transition-all duration-300 hover:glow-effect group"
              >
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center">
                      {getEventIcon(event.type)}
                    </div>
                  </div>
                  <Badge 
                    className={`absolute top-3 right-3 ${getStatusColor(event.status)}`}
                  >
                    {event.status}
                  </Badge>
                </div>
                
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      {event.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:gradient-text transition-all duration-300">
                    {event.title}
                  </CardTitle>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    {event.date}
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Users className="h-4 w-4 mr-2 text-accent" />
                      {event.participants}
                    </div>
                    <div className="flex items-center text-sm">
                      <Trophy className="h-4 w-4 mr-2 text-accent" />
                      {event.prizes}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Types of <span className="gradient-text">Events</span> We Host
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                <Code className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Hackathons</h3>
                <p className="text-muted-foreground">
                  Intensive coding competitions where teams build innovative solutions 
                  to real-world problems within time constraints.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                <Presentation className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Workshops</h3>
                <p className="text-muted-foreground">
                  Hands-on learning sessions covering various technologies, 
                  frameworks, and programming concepts.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Competitions</h3>
                <p className="text-muted-foreground">
                  Coding contests and challenges that test problem-solving skills 
                  and programming expertise.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Speaker Sessions</h3>
                <p className="text-muted-foreground">
                  Industry expert talks, career guidance sessions, and 
                  technology trend discussions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Don't Miss Our <span className="gradient-text">Next Event</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Stay updated with our latest events and be part of the coding community at ASET.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 gradient-bg text-white rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Join the Club
            </button>
            <button className="px-8 py-3 border border-accent text-accent rounded-lg font-semibold hover:bg-accent hover:text-accent-foreground transition-all">
              Follow on Instagram
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;