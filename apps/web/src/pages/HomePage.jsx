
import React from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Check, X, ArrowRight, Zap, Shield, Users, Clock, BookOpen, Video, MessageCircle, Calendar, Award, Target, Brain, Heart } from 'lucide-react';

const HomePage = () => {
  const symptoms = [
    {
      icon: <Brain className="w-8 h-8 text-[#C85A17]" />,
      title: "Mental Fog & Cynicism",
      description: "Struggling to focus, forgetting details, and feeling increasingly cynical about work and projects that used to excite you."
    },
    {
      icon: <Zap className="w-8 h-8 text-[#C85A17]" />,
      title: "Chronic Exhaustion",
      description: "Waking up tired even after 8 hours of sleep. Your energy tanks by 2 PM and weekends simply aren't enough to recover anymore."
    },
    {
      icon: <Heart className="w-8 h-8 text-[#C85A17]" />,
      title: "Emotional Detachment",
      description: "Feeling numb or disconnected from your partner, kids, and friends. Snapping over small things and lacking patience."
    },
    {
      icon: <Clock className="w-8 h-8 text-[#C85A17]" />,
      title: "Plummeting Productivity",
      description: "Working longer hours but getting less done. Tasks that used to take 20 minutes now take two hours of staring at a screen."
    }
  ];

  const programComponents = [
    {
      icon: <Video className="w-6 h-6" />,
      title: "12 Weekly 1-on-1 Sessions",
      description: "Deep-dive coaching calls tailored to your specific burnout patterns and recovery goals"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Unlimited Messaging Support",
      description: "Direct access between sessions for accountability, questions, and real-time guidance"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Evidence-Based Recovery Framework",
      description: "Structured program combining neuroscience, performance psychology, and stress management"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Personalized Action Plans",
      description: "Custom strategies that fit your life, work demands, and recovery timeline"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Burnout Prevention System",
      description: "Tools and practices to prevent relapse and maintain sustainable high performance"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Flexible Scheduling",
      description: "Sessions that work around your demanding schedule, with easy rescheduling options"
    }
  ];

  const bonuses = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Energy Optimization Toolkit",
      description: "Science-backed protocols for sleep, nutrition, and recovery"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Private Community Access",
      description: "Connect with other high-performers navigating similar challenges"
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: "Quarterly Check-ins (6 months)",
      description: "Continued support after program completion to ensure lasting results"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Lifetime Resource Library",
      description: "Access to all program materials, worksheets, and guided practices"
    }
  ];

  const comparisonData = [
    {
      feature: "Addresses root causes, not just symptoms",
      us: true,
      therapy: false,
      books: false,
      generic: false
    },
    {
      feature: "Tailored to high-performing men",
      us: true,
      therapy: false,
      books: false,
      generic: false
    },
    {
      feature: "Evidence-based, no 'woo'",
      us: true,
      therapy: true,
      books: false,
      generic: false
    },
    {
      feature: "Actionable strategies, not just talk",
      us: true,
      therapy: false,
      books: true,
      generic: false
    },
    {
      feature: "Ongoing accountability & support",
      us: true,
      therapy: true,
      books: false,
      generic: true
    },
    {
      feature: "Prevention system for long-term results",
      us: true,
      therapy: false,
      books: false,
      generic: false
    }
  ];

  const testimonials = [
    {
      quote: "John's approach completely changed how I operate. I got my energy back and finally feel present with my family again. The frameworks are practical and immediately applicable.",
      name: "Michael T.",
      role: "VP of Sales"
    },
    {
      quote: "I thought burnout was just part of the job. This program showed me how to perform at a high level without sacrificing my health or my sanity. Worth every penny.",
      name: "David R.",
      role: "Tech Founder"
    },
    {
      quote: "The most practical, no-nonsense coaching I've ever experienced. The ROI on this investment was immediate. I'm working fewer hours but getting better results.",
      name: "James L.",
      role: "Creative Director"
    }
  ];

  const faqs = [
    {
      question: "How much time does the program require each week?",
      answer: "Expect to invest about 2-3 hours per week. This includes our 60-minute coaching session and 1-2 hours of implementing the strategies, reading materials, or completing exercises. The goal is to give you time back, not add to your overwhelming plate."
    },
    {
      question: "Is this therapy?",
      answer: "No. While therapeutic, this is forward-looking coaching focused on actionable strategies, behavioral change, and performance optimization. If you are dealing with severe clinical depression or trauma, I will refer you to a licensed therapist."
    },
    {
      question: "Who is this program specifically for?",
      answer: "High-performing men—executives, founders, leaders, and professionals—who are experiencing burnout, chronic stress, or a severe drop in motivation and want an evidence-based, no-nonsense approach to getting their edge back."
    },
    {
      question: "How quickly will I see results?",
      answer: "Most clients report significant shifts in their energy, clarity, and stress levels within the first 3-4 weeks. However, rebuilding sustainable systems and fully recovering from deep burnout is a 12-week process."
    },
    {
      question: "What if my schedule is unpredictable?",
      answer: "I work exclusively with busy professionals, so flexibility is built in. You can easily reschedule sessions with 24 hours' notice, and you have unlimited messaging support between calls for when things get chaotic."
    },
    {
      question: "Do you offer refunds?",
      answer: "I offer a 14-day satisfaction guarantee. If you show up to the first two calls, do the work, and feel the program isn't right for you, I will refund your investment completely."
    }
  ];

  const scrollToCTA = () => {
    const ctaElement = document.getElementById('cta-section');
    if (ctaElement) {
      ctaElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      <Helmet>
        <title>From Burnout to Joyspan - Men's Burnout Recovery Coaching</title>
        <meta name="description" content="Evidence-based coaching for high-performing men experiencing burnout. Reclaim your energy, focus, and joy through personalized recovery strategies." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1697638164340-6c5fc558bdf2)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[#1a1a1a]"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            From Burnout to <span className="text-[#C85A17]">Joyspan</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Reclaim your energy, focus, and joy. Evidence-based coaching for high-performing men who refuse to settle for exhaustion.
          </p>
          <Button 
            onClick={scrollToCTA}
            size="lg" 
            className="bg-[#C85A17] hover:bg-[#A64A12] text-white px-8 py-6 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Book a Discovery Call <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Sounds Like You Section */}
      <section className="py-20 px-6 bg-[#1a1a1a]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Sounds like you?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {symptoms.map((symptom, index) => (
              <div 
                key={index}
                className="bg-[#242424] rounded-xl shadow-lg p-8 border border-[#333] hover:border-[#C85A17] transition-all duration-300 group"
              >
                <div className="mb-6 p-4 bg-[#1a1a1a] inline-block rounded-lg group-hover:scale-110 transition-transform duration-300">
                  {symptom.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-white">{symptom.title}</h3>
                <p className="text-lg text-gray-400 leading-relaxed">{symptom.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is Burnout Section */}
      <section className="py-16 px-6 bg-[#242424]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">What is burnout?</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            Burnout isn't just being tired. It's a state of chronic physical and emotional exhaustion caused by prolonged stress, characterized by cynicism, detachment, and reduced effectiveness. The World Health Organization recognizes it as an occupational phenomenon with serious health implications.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            The good news? Burnout is reversible with the right approach. Recovery requires more than rest—it demands strategic intervention, behavioral change, and sustainable systems.
          </p>
        </div>
      </section>

      {/* Coach Bio Section */}
      <section className="py-16 px-6 bg-[#1a1a1a]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1613186267015-46dc938f2b8f" 
                alt="Professional coach headshot"
                className="rounded-lg shadow-2xl w-full object-cover aspect-square"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Your Coach</h2>
              <p className="text-xl text-[#C85A17] mb-6 font-semibold">John Mitchell, M.S., PCC</p>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                With over a decade of experience coaching high-performing professionals, I've helped hundreds of men recover from burnout and build sustainable success. My approach combines neuroscience, performance psychology, and evidence-based stress management—no fluff, no spiritual bypassing.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                I've been where you are. After burning out in my corporate career, I rebuilt my life using the same frameworks I now teach. I understand the pressure, the expectations, and the resistance to asking for help.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My clients choose me because I deliver results, not platitudes. We focus on what works, backed by research and proven in practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Program Introduction */}
      <section className="py-16 px-6 bg-[#242424]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">The <span className="text-[#C85A17]">Joyspan</span> Program</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            A 12-week intensive coaching program designed specifically for high-performing men experiencing burnout. We don't just help you recover—we help you build a life where burnout becomes impossible.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            Through personalized coaching, evidence-based strategies, and ongoing support, you'll move from exhaustion to sustainable high performance. This isn't about working less—it's about working smarter, recovering better, and reclaiming the joy in your work and life.
          </p>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-16 px-6 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What's Included</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programComponents.map((component, index) => (
              <Card key={index} className="bg-[#242424] border-[#333] hover:border-[#C85A17] transition-all duration-300 transform hover:scale-105">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#C85A17]/10 rounded-lg flex items-center justify-center mb-4 text-[#C85A17]">
                    {component.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{component.title}</h3>
                  <p className="text-gray-400">{component.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bonuses Section */}
      <section className="py-16 px-6 bg-[#242424]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">But also...</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {bonuses.map((bonus, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-6 bg-[#1a1a1a] rounded-lg border border-[#333] hover:border-[#C85A17] transition-all duration-300"
              >
                <div className="w-10 h-10 bg-[#C85A17]/10 rounded-lg flex items-center justify-center flex-shrink-0 text-[#C85A17]">
                  {bonus.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{bonus.title}</h3>
                  <p className="text-gray-400">{bonus.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First CTA Section */}
      <section id="cta-section" className="py-16 px-6 bg-[#1a1a1a]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to reclaim your energy?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Book a free 30-minute discovery call. No pressure, no sales pitch—just an honest conversation about where you are and where you want to be.
          </p>
          <Button 
            size="lg" 
            className="bg-[#C85A17] hover:bg-[#A64A12] text-white px-8 py-6 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Book a Discovery Call <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-6 bg-[#242424]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Investment</h2>
          <div className="bg-[#1a1a1a] border-2 border-[#C85A17] rounded-lg p-8 md:p-12 text-center max-w-2xl mx-auto">
            <div className="mb-6">
              <p className="text-5xl md:text-6xl font-bold text-[#C85A17] mb-2">$4,997</p>
              <p className="text-xl text-gray-400">12-week program</p>
            </div>
            <div className="border-t border-[#333] pt-6 mb-6">
              <p className="text-lg text-gray-300 mb-4">Payment options available:</p>
              <div className="space-y-2 text-gray-400">
                <p>• Pay in full: $4,997</p>
                <p>• 3 monthly payments: $1,799/month</p>
                <p>• 6 monthly payments: $899/month</p>
              </div>
            </div>
            <p className="text-gray-400 italic">
              What's the cost of staying burned out? Lost productivity, damaged relationships, declining health. This is an investment in your future, not an expense.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Client Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-[#242424] p-8 rounded-lg border-l-4 border-[#C85A17] shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
              >
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold text-white text-lg">{testimonial.name}</p>
                  <p className="text-[#C85A17]">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-[#242424]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-[#1a1a1a] border border-[#333] rounded-lg px-6"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-[#C85A17] hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 px-6 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Choose Joyspan?</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-[#333]">
                  <th className="text-left p-4 font-semibold text-gray-400">Feature</th>
                  <th className="p-4 font-semibold text-[#C85A17]">Joyspan</th>
                  <th className="p-4 font-semibold text-gray-400">Traditional Therapy</th>
                  <th className="p-4 font-semibold text-gray-400">Self-Help Books</th>
                  <th className="p-4 font-semibold text-gray-400">Generic Coaching</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index} className="border-b border-[#333] hover:bg-[#242424] transition-colors">
                    <td className="p-4 text-gray-300">{row.feature}</td>
                    <td className="p-4 text-center">
                      {row.us ? (
                        <Check className="w-6 h-6 text-[#C85A17] mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-gray-600 mx-auto" />
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.therapy ? (
                        <Check className="w-6 h-6 text-gray-600 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-gray-600 mx-auto" />
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.books ? (
                        <Check className="w-6 h-6 text-gray-600 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-gray-600 mx-auto" />
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.generic ? (
                        <Check className="w-6 h-6 text-gray-600 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-gray-600 mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#242424] to-[#1a1a1a]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Your next chapter starts here</h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            You've read this far because something needs to change. The question isn't whether you can recover from burnout—it's whether you're ready to commit to the process.
          </p>
          <p className="text-lg text-gray-300 mb-10">
            Book your discovery call. Let's talk about what's possible.
          </p>
          <Button 
            size="lg" 
            className="bg-[#C85A17] hover:bg-[#A64A12] text-white px-10 py-7 text-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Book a Discovery Call <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-[#0f0f0f] border-t border-[#333]">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p>&copy; 2026 From Burnout to Joyspan. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
