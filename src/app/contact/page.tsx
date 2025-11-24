"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mail, Phone, MapPin, Clock, MessageCircle, Headphones } from 'lucide-react';

const ContactUs = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: 'General Support',
      description: 'Get help via email',
      contact: 'support@woovelt.com',
      availability: 'Response within 24 hours',
    },
    {
      icon: Mail,
      title: 'Contact Us',
      description: 'General inquiries',
      contact: 'contact@woovelt.com',
      availability: 'Response within 24 hours',
    },
    {
      icon: Mail,
      title: 'Information',
      description: 'General information',
      contact: 'info@woovelt.com',
      availability: 'Response within 24 hours',
    },
  ];

  const offices = [
    {
      city: 'Frankfurt',
      address: 'Financial District, Frankfurt, Germany',
    },
  ];

  return (
    <div className="bg-gradient-subtle">

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Have questions about money transfers or need help with our platform?
              We're here to help you find the best solution for your needs.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">Send us a Message</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="Enter your first name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Enter your last name" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="Enter your email address" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number (Optional)</Label>
                    <Input id="phone" type="tel" placeholder="Enter your phone number" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="support">Technical Support</SelectItem>
                        <SelectItem value="partnership">Partnership</SelectItem>
                        <SelectItem value="press">Press & Media</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us how we can help you..."
                      className="min-h-[120px]"
                    />
                  </div>

                  <Button
                    className="w-full btn-primary"
                    size="lg"
                    onClick={() => {
                      const firstName = (document.getElementById('firstName') as HTMLInputElement)?.value || '';
                      const lastName = (document.getElementById('lastName') as HTMLInputElement)?.value || '';
                      const email = (document.getElementById('email') as HTMLInputElement)?.value || '';
                      const phone = (document.getElementById('phone') as HTMLInputElement)?.value || '';
                      const subject = (document.querySelector('[data-radix-collection-item]') as HTMLElement)?.textContent || 'General Inquiry';
                      const message = (document.getElementById('message') as HTMLTextAreaElement)?.value || '';

                      const body = encodeURIComponent(`
Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}

Message:
${message}
                      `);

                      const mailtoLink = `mailto:support@woovelt.com?subject=${encodeURIComponent(subject)}&body=${body}`;
                      window.location.href = mailtoLink;
                    }}
                  >
                    Send Message
                  </Button>

                  <p className="text-sm text-muted-foreground text-center">
                    We'll get back to you within 24 hours
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Methods */}
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6">Get in Touch</h2>
                <div className="grid gap-4">
                  {contactMethods.map((method, index) => (
                    <Card key={index} className="hover-lift cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-primary-subtle rounded-lg flex items-center justify-center">
                            <method.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-heading font-semibold mb-1">
                              {method.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-1">
                              {method.description}
                            </p>
                            <p className="font-medium text-primary mb-1">
                              {method.contact}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {method.availability}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Office Locations */}
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6">Our Offices</h2>
                <div className="space-y-4">
                  {offices.map((office, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h3 className="font-heading font-semibold text-lg mb-2">
                          {office.city}
                        </h3>
                         <div className="space-y-2 text-sm">
                           <div className="flex items-start gap-2">
                             <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                             <span className="text-muted-foreground">{office.address}</span>
                           </div>
                         </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Business Inquiries */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-2">
                    Business Inquiries
                  </h3>
                  <p className="mb-4 opacity-90">
                    Interested in partnerships or business opportunities?
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>contact@woovelt.com</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ContactUsPage() {
  return <ContactUs />;
}
