import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CourseCard } from '@/components/courses/CourseCard';
import { ScrollAnimationWrapper } from '@/components/common/ScrollAnimationWrapper';
import { useLanguage } from '@/contexts/LanguageContext';
import { getFeaturedCourses } from '@/db/api';
import type { Course } from '@/types/types';
import { BookOpen, Code, Briefcase, Palette, TrendingUp, Heart, Star, Quote } from 'lucide-react';

const categories = [
  { name: 'Tech', icon: Code, color: 'text-blue-600' },
  { name: 'Business', icon: Briefcase, color: 'text-green-600' },
  { name: 'Design', icon: Palette, color: 'text-purple-600' },
  { name: 'Marketing', icon: TrendingUp, color: 'text-orange-600' },
  { name: 'Personal Development', icon: Heart, color: 'text-pink-600' },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Software Developer',
    content: 'Shiksa transformed my career! The courses are well-structured and the instructors are top-notch.',
    rating: 5,
  },
  {
    name: 'John Davis',
    role: 'Marketing Manager',
    content: 'I learned practical skills that I could immediately apply to my job. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Emily Chen',
    role: 'UX Designer',
    content: 'The UI/UX course was exactly what I needed. Great content and excellent support.',
    rating: 5,
  },
];

export default function Home() {
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  const categories = [
    { name: t.tech, icon: Code, color: 'text-blue-600' },
    { name: t.business, icon: Briefcase, color: 'text-green-600' },
    { name: t.design, icon: Palette, color: 'text-purple-600' },
    { name: t.marketing, icon: TrendingUp, color: 'text-orange-600' },
    { name: t.personalDevelopment, icon: Heart, color: 'text-pink-600' },
  ];

  useEffect(() => {
    const loadFeaturedCourses = async () => {
      const courses = await getFeaturedCourses(6);
      setFeaturedCourses(courses);
      setLoading(false);
    };
    loadFeaturedCourses();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-hero text-primary-foreground py-20 xl:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl float-animation" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl float-animation" style={{ animationDelay: '2s' }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <ScrollAnimationWrapper animation="fade-in">
              <h1 className="text-4xl xl:text-6xl font-bold leading-tight drop-shadow-lg">
                {t.heroTitle}
              </h1>
            </ScrollAnimationWrapper>
            <ScrollAnimationWrapper animation="fade-in" delay={1}>
              <p className="text-xl xl:text-2xl opacity-90 font-semibold">
                {t.heroTagline}
              </p>
            </ScrollAnimationWrapper>
            <ScrollAnimationWrapper animation="fade-in" delay={2}>
              <p className="text-lg opacity-80">
                {t.heroDescription}
              </p>
            </ScrollAnimationWrapper>
            <ScrollAnimationWrapper animation="scale-in" delay={3}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/courses">
                  <Button size="lg" className="text-lg px-8 button-3d shadow-3d-lg bg-white text-primary hover:shadow-glow hover:scale-105">
                    <BookOpen className="mr-2 h-5 w-5" />
                    {t.exploreCourses}
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="lg" variant="outline" className="text-lg px-8 border-2 border-white text-white hover:bg-white hover:text-primary button-3d shadow-3d-md">
                    {t.joinFree}
                  </Button>
                </Link>
              </div>
            </ScrollAnimationWrapper>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 xl:py-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollAnimationWrapper animation="slide-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl xl:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {t.featuredCourses}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t.featuredCoursesDesc}
              </p>
            </div>
          </ScrollAnimationWrapper>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden shadow-3d-md border-0">
                  <div className="aspect-video bg-muted animate-pulse" />
                  <CardHeader>
                    <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                    <div className="h-6 bg-muted rounded animate-pulse" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {featuredCourses.map((course, index) => (
                <ScrollAnimationWrapper key={course.id} animation="slide-up" delay={Math.min((index % 3) + 1, 3)}>
                  <CourseCard course={course} />
                </ScrollAnimationWrapper>
              ))}
            </div>
          )}

          <ScrollAnimationWrapper animation="fade-in">
            <div className="text-center mt-12">
              <Link to="/courses">
                <Button size="lg" className="button-3d shadow-3d-md bg-gradient-to-r from-primary to-secondary border-0">
                  {t.viewAllCourses}
                </Button>
              </Link>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 xl:py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <ScrollAnimationWrapper animation="slide-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl xl:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {t.browseByCategory}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t.browseCategoryDesc}
              </p>
            </div>
          </ScrollAnimationWrapper>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 xl:gap-6">
            {categories.map((category, index) => (
              <ScrollAnimationWrapper key={category.name} animation="scale-in" delay={index + 1}>
                <Link to={`/categories?category=${encodeURIComponent(category.name)}`}>
                  <Card className="card-3d shadow-3d-md border-0 cursor-pointer bg-white/80 dark:bg-card/80 backdrop-blur-sm">
                    <CardContent className="flex flex-col items-center justify-center p-6 xl:p-8 text-center">
                      <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 mb-4 shadow-inner-3d">
                        <category.icon className={`h-12 w-12 xl:h-16 xl:w-16 ${category.color}`} />
                      </div>
                      <h3 className="font-semibold text-sm xl:text-base">{category.name}</h3>
                    </CardContent>
                  </Card>
                </Link>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 xl:py-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollAnimationWrapper animation="slide-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl xl:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {t.whatStudentsSay}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t.testimonialsDesc}
              </p>
            </div>
          </ScrollAnimationWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <ScrollAnimationWrapper key={index} animation="slide-up" delay={Math.min((index % 3) + 1, 3)}>
                <Card className="relative card-3d shadow-3d-md border-0 bg-gradient-to-br from-white to-primary/5 dark:from-card dark:to-primary/10">
                  <CardHeader>
                    <Quote className="h-10 w-10 text-primary/20 absolute top-4 right-4" />
                    <div className="flex gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400 drop-shadow-sm" />
                      ))}
                    </div>
                    <CardTitle className="text-lg font-bold">{testimonial.name}</CardTitle>
                    <p className="text-sm text-primary font-medium">{testimonial.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{testimonial.content}</p>
                  </CardContent>
                </Card>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 xl:py-20 gradient-hero text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-64 h-64 bg-white rounded-full blur-3xl float-animation" />
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-white rounded-full blur-3xl float-animation" style={{ animationDelay: '3s' }} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollAnimationWrapper animation="fade-in">
            <h2 className="text-3xl xl:text-4xl font-bold mb-4 drop-shadow-lg">
              {t.readyToLearn}
            </h2>
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper animation="fade-in" delay={1}>
            <p className="text-lg xl:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              {t.ctaDescription}
            </p>
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper animation="scale-in" delay={2}>
            <Link to="/signup">
              <Button size="lg" className="button-3d shadow-3d-lg bg-white text-primary hover:shadow-glow hover:scale-105">
                {t.getStartedNow}
              </Button>
            </Link>
          </ScrollAnimationWrapper>
        </div>
      </section>
    </div>
  );
}
