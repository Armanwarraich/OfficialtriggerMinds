import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Heart, Zap, Users, Code2, BookOpen } from 'lucide-react';

const About = () => {
  const technologies = [
    'Python', 'C', 'C++', 'Java', 'Data Structures', 'Algorithms', 
    'Web Development', 'Machine Learning', 'Competitive Programming'
  ];

  const values = [
    {
      icon: <Target className="h-6 w-6" />,
      title: 'Innovation',
      description: 'Pushing boundaries and exploring new possibilities in technology'
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: 'Collaboration',
      description: 'Building together, learning together, growing together'
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Excellence',
      description: 'Striving for the highest standards in everything we do'
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: 'Community',
      description: 'Creating an inclusive environment where everyone can thrive'
    }
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Trigger Mind Club</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            The official coding club of ASET, where passion meets purpose and logic meets creativity.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Our <span className="gradient-text">Mission</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                To ignite passion for coding among ASET students and create a thriving ecosystem 
                where innovation flourishes. We believe that when logic meets chaos, extraordinary 
                solutions emerge.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center">
                  <Code2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">Empowering Developers</h3>
                  <p className="text-sm text-muted-foreground">
                    Building the next generation of tech leaders
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <Card key={index} className="text-center p-4 hover-scale transition-all duration-300">
                  <CardContent className="pt-4">
                    <div className="w-10 h-10 mx-auto mb-3 rounded-lg gradient-bg flex items-center justify-center">
                      {React.cloneElement(value.icon, { className: "h-5 w-5 text-white" })}
                    </div>
                    <h3 className="font-semibold text-sm mb-2">{value.title}</h3>
                    <p className="text-xs text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6">
              Our <span className="gradient-text">Culture</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We foster a culture of collaborative learning, innovation, and continuous growth. 
              Our diverse community works on exciting projects that push the boundaries of technology.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg gradient-bg flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Collaborative Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We believe in learning together through workshops, study groups, and peer mentoring. 
                  Knowledge shared is knowledge multiplied.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg gradient-bg flex items-center justify-center">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Innovation Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  From hackathons to research projects, we encourage creative problem-solving 
                  and out-of-the-box thinking in everything we do.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg gradient-bg flex items-center justify-center">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Diverse Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our members work on a wide range of projects - from web applications 
                  to machine learning models, ensuring everyone finds their passion.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            <span className="gradient-text">Technologies</span> We Focus On
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Master the tools and languages that drive modern software development
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="px-4 py-2 text-sm font-medium hover-scale transition-all duration-200 hover:bg-accent hover:text-accent-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to be Part of Our <span className="gradient-text">Journey</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join Trigger Mind Club and unlock your potential in the world of coding and innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 gradient-bg text-white rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Join the Club
            </button>
            <button className="px-8 py-3 border border-accent text-accent rounded-lg font-semibold hover:bg-accent hover:text-accent-foreground transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;