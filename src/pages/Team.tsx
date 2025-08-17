import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { 
  Megaphone, 
  Palette, 
  Users, 
  TrendingUp, 
  Share2, 
  Code, 
  PenTool,
  Calendar,
  Star
} from 'lucide-react';

const Team = () => {
  const teams = [
    {
      id: 'design',
      title: 'Design Team',
      icon: <Palette className="h-6 w-6" />,
      description: 'Create stunning visuals, UI/UX designs, and brand materials for the club.',
      skills: ['Photoshop', 'Figma', 'Illustrator', 'UI/UX Design', 'Branding'],
      responsibilities: [
        'Design event posters and promotional materials',
        'Create social media graphics and content',
        'Develop club branding and visual identity',
        'Design certificates and merchandise'
      ]
    },
    {
      id: 'management',
      title: 'Management & Editorial',
      icon: <Users className="h-6 w-6" />,
      description: 'Manage operations, coordinate events, and handle editorial content.',
      skills: ['Leadership', 'Project Management', 'Writing', 'Content Strategy'],
      responsibilities: [
        'Plan and coordinate club events',
        'Manage club operations and logistics',
        'Create and edit written content',
        'Handle administrative tasks'
      ]
    },
    {
      id: 'marketing',
      title: 'Marketing Team',
      icon: <TrendingUp className="h-6 w-6" />,
      description: 'Promote events, manage partnerships, and grow club visibility.',
      skills: ['Digital Marketing', 'Event Promotion', 'Partnership Building'],
      responsibilities: [
        'Develop marketing strategies for events',
        'Build partnerships with other organizations',
        'Manage promotional campaigns',
        'Analyze marketing performance'
      ]
    },
    {
      id: 'social-media',
      title: 'Social Media Team',
      icon: <Share2 className="h-6 w-6" />,
      description: 'Manage social media presence and engage with the community.',
      skills: ['Content Creation', 'Social Media Management', 'Community Engagement'],
      responsibilities: [
        'Manage Instagram and LinkedIn accounts',
        'Create engaging social media content',
        'Interact with followers and community',
        'Track social media analytics'
      ]
    },
    {
      id: 'technical',
      title: 'Technical Team',
      icon: <Code className="h-6 w-6" />,
      description: 'Develop technical projects, maintain club infrastructure, and lead workshops.',
      skills: ['Programming', 'Web Development', 'Project Development', 'Teaching'],
      responsibilities: [
        'Develop and maintain club website',
        'Lead technical workshops and sessions',
        'Create coding projects and tutorials',
        'Provide technical support for events'
      ]
    }
  ];

  const benefits = [
    {
      icon: <Star className="h-5 w-5" />,
      title: 'Leadership Experience',
      description: 'Develop leadership skills by managing projects and leading initiatives'
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: 'Networking',
      description: 'Build valuable connections with peers, industry professionals, and alumni'
    },
    {
      icon: <PenTool className="h-5 w-5" />,
      title: 'Skill Development',
      description: 'Enhance technical and soft skills through real-world projects'
    },
    {
      icon: <Calendar className="h-5 w-5" />,
      title: 'Event Management',
      description: 'Gain hands-on experience in organizing and managing technical events'
    }
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section with Announcement */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          {/* Announcement Banner */}
          <div className="mb-8 p-6 rounded-xl gradient-bg text-white animate-fade-in">
            <div className="flex items-center justify-center mb-4">
              <Megaphone className="h-8 w-8 mr-3" />
              <h2 className="text-2xl font-bold">We Are Hiring!</h2>
            </div>
            <p className="text-lg mb-4">
              Core Team Applications Open for Academic Year 2025-26
            </p>
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              Apply by August 31, 2025
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Join Our <span className="gradient-text">Core Team</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Be part of the leadership team that drives innovation and builds the future of 
            coding culture at ASET. Choose your area of expertise and make an impact.
          </p>
        </div>
      </section>

      {/* Teams Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Choose Your <span className="gradient-text">Team</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map((team) => (
              <Card 
                key={team.id} 
                className="p-6 hover-scale transition-all duration-300 hover:glow-effect group"
              >
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 mb-4 rounded-lg gradient-bg flex items-center justify-center">
                    {React.cloneElement(team.icon, { className: "h-6 w-6 text-white" })}
                  </div>
                  <CardTitle className="text-xl group-hover:gradient-text transition-all duration-300">
                    {team.title}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm">
                    {team.description}
                  </p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Key Skills:</h4>
                    <div className="flex flex-wrap gap-1">
                      {team.skills.map((skill, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Responsibilities:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {team.responsibilities.slice(0, 2).map((resp, index) => (
                        <li key={index} className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                      <li className="text-accent">+ more responsibilities</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Join Our <span className="gradient-text">Core Team</span>?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 rounded-lg bg-background hover-scale transition-all duration-300">
                <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                  {React.cloneElement(benefit.icon, { className: "h-5 w-5 text-white" })}
                </div>
                <div>
                  <h3 className="font-bold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Timeline */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Application <span className="gradient-text">Timeline</span>
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4 p-6 rounded-lg bg-card">
              <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                1
              </div>
              <div>
                <h3 className="font-bold">Applications Open</h3>
                <p className="text-sm text-muted-foreground">August 1 - 31, 2025</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 p-6 rounded-lg bg-card">
              <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                2
              </div>
              <div>
                <h3 className="font-bold">Application Review</h3>
                <p className="text-sm text-muted-foreground">September 1 - 10, 2025</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 p-6 rounded-lg bg-card">
              <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                3
              </div>
              <div>
                <h3 className="font-bold">Interviews & Selection</h3>
                <p className="text-sm text-muted-foreground">September 11 - 20, 2025</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 p-6 rounded-lg bg-card">
              <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                4
              </div>
              <div>
                <h3 className="font-bold">Results Announced</h3>
                <p className="text-sm text-muted-foreground">September 25, 2025</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to <span className="gradient-text">Lead</span> with Us?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join our core team and help shape the future of Trigger Mind Club. 
            Applications are open - don't miss this opportunity!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="gradient-bg hover:opacity-90 transition-opacity">
              <Link to="/join">Apply Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </div>
          
          <div className="mt-8 p-4 bg-card rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Application Deadline:</strong> August 31, 2025 | 
              <strong> Questions?</strong> Reach out to us on Instagram or email
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;