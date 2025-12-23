import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Users, Award, Globe } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Active Learners', value: '50,000+' },
  { icon: BookOpen, label: 'Courses Available', value: '1,000+' },
  { icon: Award, label: 'Expert Instructors', value: '200+' },
  { icon: Globe, label: 'Countries Reached', value: '150+' },
];

const values = [
  {
    title: 'Quality Education',
    description: 'We partner with industry experts to deliver high-quality, practical courses that help you achieve your goals.',
  },
  {
    title: 'Accessible Learning',
    description: 'Learn at your own pace, anytime, anywhere. Our platform is designed to fit your schedule and learning style.',
  },
  {
    title: 'Community Support',
    description: 'Join a global community of learners. Share knowledge, ask questions, and grow together.',
  },
  {
    title: 'Career Growth',
    description: 'Gain skills that matter. Our courses are designed to help you advance your career and achieve success.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-12 xl:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl xl:text-5xl font-bold mb-4">About Shiksa</h1>
          <p className="text-lg opacity-90 max-w-3xl">
            Empowering learners worldwide with quality education and skill development
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 xl:py-16">
        <div className="max-w-4xl mx-auto space-y-16">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Shiksa, we believe that education is the key to unlocking human potential. Our mission is to make 
              high-quality education accessible to everyone, everywhere. We partner with leading experts and 
              institutions to bring you courses that are practical, engaging, and designed to help you succeed in 
              your personal and professional life.
            </p>
          </section>

          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Our Impact</h2>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <stat.icon className="h-12 w-12 text-primary mb-4" />
                    <p className="text-3xl font-bold mb-2">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold">Why Choose Shiksa?</h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                <strong className="text-foreground">Expert Instructors:</strong> Learn from industry professionals 
                with years of real-world experience.
              </p>
              <p className="leading-relaxed">
                <strong className="text-foreground">Flexible Learning:</strong> Study at your own pace with 
                lifetime access to course materials.
              </p>
              <p className="leading-relaxed">
                <strong className="text-foreground">Practical Skills:</strong> Gain hands-on experience with 
                projects and assignments that mirror real-world scenarios.
              </p>
              <p className="leading-relaxed">
                <strong className="text-foreground">Affordable Education:</strong> Quality education shouldn't 
                break the bank. We offer competitive pricing and regular promotions.
              </p>
              <p className="leading-relaxed">
                <strong className="text-foreground">Certificate of Completion:</strong> Showcase your achievements 
                with certificates you can share on LinkedIn and your resume.
              </p>
            </div>
          </section>

          <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg p-8 xl:p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
            <p className="text-lg opacity-90 mb-6">
              Start your learning journey today and become part of a global community of learners
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
