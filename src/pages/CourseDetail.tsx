import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getCourseById, enrollInCourse, getEnrollment } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import type { Course, Enrollment } from '@/types/types';
import { Star, Clock, BarChart, CheckCircle, ChevronDown, ChevronUp, BookOpen } from 'lucide-react';

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([0]));
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const loadCourse = async () => {
      if (!id) return;
      
      setLoading(true);
      const courseData = await getCourseById(id);
      setCourse(courseData);

      if (user && courseData) {
        const enrollmentData = await getEnrollment(user.id, id);
        setEnrollment(enrollmentData);
      }
      
      setLoading(false);
    };

    loadCourse();
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) {
      toast({
        title: 'Login Required',
        description: 'Please login to enroll in this course',
        variant: 'destructive',
      });
      navigate('/login', { state: { from: `/courses/${id}` } });
      return;
    }

    if (!id) return;

    setEnrolling(true);
    const result = await enrollInCourse(user.id, id);
    setEnrolling(false);

    if (result) {
      setEnrollment(result);
      toast({
        title: 'Success',
        description: 'Successfully enrolled in the course',
      });
    } else {
      toast({
        title: 'Error',
        description: 'Failed to enroll in the course',
        variant: 'destructive',
      });
    }
  };

  const toggleSection = (index: number) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSections(newExpanded);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
        <Link to="/courses">
          <Button>Browse Courses</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Course Banner */}
      <div className="relative bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 py-12 xl:py-16">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="text-sm">{course.category}</Badge>
                <Badge variant="secondary" className="text-sm">{course.difficulty_level}</Badge>
              </div>
              
              <h1 className="text-3xl xl:text-5xl font-bold">{course.title}</h1>
              
              <p className="text-lg opacity-90">{course.description}</p>
              
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{course.rating.toFixed(1)}</span>
                </div>
                {course.duration && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    <span>{course.duration}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <BarChart className="h-5 w-5" />
                  <span>{course.difficulty_level}</span>
                </div>
              </div>

              <div className="pt-4">
                {enrollment ? (
                  <Link to="/my-learning">
                    <Button size="lg" variant="secondary">
                      <BookOpen className="mr-2 h-5 w-5" />
                      Go to My Learning
                    </Button>
                  </Link>
                ) : (
                  <Button size="lg" onClick={handleEnroll} disabled={enrolling} variant="secondary">
                    {enrolling ? 'Enrolling...' : 'Enroll Now'}
                  </Button>
                )}
              </div>
            </div>

            <div className="hidden xl:block">
              <Card className="overflow-hidden">
                <img
                  src={course.banner_url || course.thumbnail_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                  alt={course.title}
                  className="w-full aspect-video object-cover"
                />
              </Card>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            {/* What You'll Learn */}
            {course.what_you_learn && course.what_you_learn.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>What You'll Learn</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {course.what_you_learn.map((item, index) => (
                      <div key={index} className="flex gap-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Course Curriculum */}
            {course.curriculum && course.curriculum.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Course Curriculum</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {course.curriculum.map((section, index) => (
                    <div key={index} className="border rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleSection(index)}
                        className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                      >
                        <span className="font-semibold text-left">{section.title}</span>
                        {expandedSections.has(index) ? (
                          <ChevronUp className="h-5 w-5" />
                        ) : (
                          <ChevronDown className="h-5 w-5" />
                        )}
                      </button>
                      {expandedSections.has(index) && (
                        <div className="px-4 pb-4 space-y-2">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <div key={lessonIndex} className="flex items-center gap-2 text-sm text-muted-foreground pl-4">
                              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                              {lesson}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Instructor Info */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Instructor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{course.instructor_name}</h3>
                  {course.instructor_bio && (
                    <p className="text-sm text-muted-foreground mt-2">{course.instructor_bio}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium">{course.category}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm text-muted-foreground">Difficulty Level</p>
                  <p className="font-medium">{course.difficulty_level}</p>
                </div>
                {course.duration && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-medium">{course.duration}</p>
                    </div>
                  </>
                )}
                <Separator />
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{course.rating.toFixed(1)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
