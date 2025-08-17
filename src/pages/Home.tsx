import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Code, Users, Trophy, Lightbulb } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-accent animate-float"></div>
          <div className="absolute top-40 right-32 w-20 h-20 rounded-full bg-primary animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-40 left-32 w-24 h-24 rounded-full bg-accent animate-float" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto rounded-full gradient-bg flex items-center justify-center mb-4 animate-glow">
              <span className="text-white font-bold text-2xl">TM</span>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            <span className="gradient-text">Trigger Mind Club</span>
            <br />
            <span className="text-foreground">ASET</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in" style={{animationDelay: '0.3s'}}>
            Where Logic and Chaos Meet
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{animationDelay: '0.6s'}}>
            <Button asChild size="lg" className="gradient-bg hover:opacity-90 transition-opacity">
              <Link to="/join">Join the Club</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Welcome to <span className="gradient-text">Trigger Mind Club</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              The official coding club of ASET, dedicated to fostering innovation, collaboration, 
              and excellence in programming among students. We believe in creating a community where 
              logic meets creativity and chaos transforms into breakthrough solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover-scale transition-all duration-300 hover:glow-effect">
              <CardContent className="pt-6">
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg gradient-bg flex items-center justify-center">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold mb-2">Coding Excellence</h3>
                <p className="text-sm text-muted-foreground">
                  Master Python, C, C++, Java, and Data Structures & Algorithms
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover-scale transition-all duration-300 hover:glow-effect">
              <CardContent className="pt-6">
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg gradient-bg flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold mb-2">Community</h3>
                <p className="text-sm text-muted-foreground">
                  Join a vibrant community of passionate developers and innovators
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover-scale transition-all duration-300 hover:glow-effect">
              <CardContent className="pt-6">
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg gradient-bg flex items-center justify-center">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold mb-2">Competitions</h3>
                <p className="text-sm text-muted-foreground">
                  Participate in hackathons, coding competitions, and tech challenges
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover-scale transition-all duration-300 hover:glow-effect">
              <CardContent className="pt-6">
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg gradient-bg flex items-center justify-center">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold mb-2">Innovation</h3>
                <p className="text-sm text-muted-foreground">
                  Transform ideas into reality through collaborative projects
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-card">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="gradient-text">Trigger Your Mind</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join our community of innovators, problem-solvers, and future tech leaders. 
            Let's code the future together!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="gradient-bg hover:opacity-90 transition-opacity">
              <Link to="/join">Join Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Link to="/events">View Events</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;