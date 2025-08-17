import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { MessageSquare, Send, Star, ThumbsUp, Heart } from 'lucide-react';

const Feedback = () => {
  const [feedbackData, setFeedbackData] = useState({
    name: '',
    email: '',
    feedback: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFeedbackData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!feedbackData.feedback.trim()) {
      toast({
        title: "Feedback Required",
        description: "Please share your feedback before submitting.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Here you would typically submit to your backend/database
      // For now, we'll simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Thank You!",
        description: "Your feedback has been submitted successfully. We appreciate your input!",
      });
      
      // Reset form
      setFeedbackData({
        name: '',
        email: '',
        feedback: ''
      });
      
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const testimonials = [
    {
      name: "Arjun S.",
      year: "Third Year CSE",
      feedback: "Trigger Mind Club has been instrumental in improving my coding skills. The workshops and hackathons are amazing!",
      rating: 5
    },
    {
      name: "Priya M.",
      year: "Second Year IT",
      feedback: "Great community of like-minded people. The mentorship and collaborative environment helped me grow a lot.",
      rating: 5
    },
    {
      name: "Rohit K.",
      year: "Final Year ECE",
      feedback: "The technical sessions and competitive programming practice sessions are really well organized.",
      rating: 4
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Your <span className="gradient-text">Feedback</span> Matters
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            We'd love to hear your thoughts! Your feedback helps us improve and create 
            better experiences for the entire Trigger Mind Club community.
          </p>
          <div className="flex items-center justify-center space-x-2">
            <MessageSquare className="h-5 w-5 text-accent" />
            <span className="text-accent font-medium">We value every opinion</span>
          </div>
        </div>
      </section>

      {/* Feedback Form */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-2xl">
          <Card className="p-6">
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full gradient-bg flex items-center justify-center">
                <MessageSquare className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Share Your Thoughts</CardTitle>
              <p className="text-muted-foreground">
                Tell us about your experience, suggestions, or anything you'd like to share
              </p>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name (Optional)</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={feedbackData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email (Optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={feedbackData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="feedback">Your Feedback *</Label>
                  <Textarea
                    id="feedback"
                    placeholder="Share your thoughts, suggestions, experiences, or anything you'd like us to know..."
                    value={feedbackData.feedback}
                    onChange={(e) => handleInputChange('feedback', e.target.value)}
                    className="min-h-[120px]"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Your feedback is valuable to us and helps improve our club activities
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full gradient-bg hover:opacity-90 transition-opacity"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Send className="h-4 w-4" />
                      <span>Submit Feedback</span>
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Our <span className="gradient-text">Members</span> Say
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover-scale transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    {renderStars(testimonial.rating)}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.feedback}"
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.year}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback Stats */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-center mb-8">
            Your Voice <span className="gradient-text">Drives</span> Our Improvement
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-lg bg-card hover-scale transition-all duration-300">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full gradient-bg flex items-center justify-center">
                <ThumbsUp className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">95%</h3>
              <p className="text-sm text-muted-foreground">Positive Feedback</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-card hover-scale transition-all duration-300">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full gradient-bg flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">200+</h3>
              <p className="text-sm text-muted-foreground">Feedback Received</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-card hover-scale transition-all duration-300">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full gradient-bg flex items-center justify-center">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">50+</h3>
              <p className="text-sm text-muted-foreground">Improvements Made</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold mb-4">
            Want to Share More <span className="gradient-text">Detailed</span> Feedback?
          </h2>
          <p className="text-muted-foreground mb-6">
            For detailed discussions or specific suggestions, feel free to reach out to us directly 
            through our social media channels or email.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <MessageSquare className="h-4 w-4 mr-2" />
              Message on Instagram
            </Button>
            <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Send className="h-4 w-4 mr-2" />
              Email Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Feedback;