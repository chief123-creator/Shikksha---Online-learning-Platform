import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { getUserEnrollments } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';
import type { EnrollmentWithCourse } from '@/types/types';
import { BookOpen, Clock } from 'lucide-react';

export default function MyLearning() {
  const [enrollments, setEnrollments] = useState<EnrollmentWithCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const loadEnrollments = async () => {
      if (!user) return;
      
      setLoading(true);
      const data = await getUserEnrollments(user.id);
      setEnrollments(data);
      setLoading(false);
    };

    loadEnrollments();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-12 xl:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl xl:text-5xl font-bold mb-4">My Learning</h1>
          <p className="text-lg opacity-90">
            Continue your learning journey and track your progress
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {enrollments.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No Courses Yet</h2>
            <p className="text-muted-foreground mb-6">
              Start learning by enrolling in a course
            </p>
            <Link to="/courses">
              <Button size="lg">Browse Courses</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">
                Enrolled Courses ({enrollments.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {enrollments.map((enrollment) => (
                <Card key={enrollment.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video w-full overflow-hidden bg-muted">
                    <img
                      src={enrollment.course.thumbnail_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
                      alt={enrollment.course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <CardHeader className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{enrollment.course.category}</Badge>
                      {enrollment.course.duration && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{enrollment.course.duration}</span>
                        </div>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg line-clamp-2">
                      {enrollment.course.title}
                    </h3>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{enrollment.progress}%</span>
                      </div>
                      <Progress value={enrollment.progress} className="h-2" />
                    </div>
                    
                    <p className="text-xs text-muted-foreground">
                      Last accessed: {new Date(enrollment.last_accessed_at).toLocaleDateString()}
                    </p>
                  </CardContent>

                  <CardFooter>
                    <Link to={`/courses/${enrollment.course_id}`} className="w-full">
                      <Button className="w-full">
                        {enrollment.progress === 0 ? 'Start Learning' : 'Continue Learning'}
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
