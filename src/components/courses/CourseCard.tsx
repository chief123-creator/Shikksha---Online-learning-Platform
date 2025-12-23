import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Clock } from 'lucide-react';
import type { Course } from '@/types/types';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="overflow-hidden card-3d shadow-3d-md border-0 bg-card">
      <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 relative">
        <img
          src={course.thumbnail_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      
      <CardHeader className="space-y-3 relative">
        <div className="flex items-center justify-between">
          <Badge className="shadow-3d-sm bg-gradient-to-r from-primary to-secondary border-0 text-primary-foreground">
            {course.category}
          </Badge>
          <div className="flex items-center gap-1 text-sm bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded-full shadow-3d-sm">
            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
            <span className="font-semibold text-yellow-700 dark:text-yellow-300">{course.rating.toFixed(1)}</span>
          </div>
        </div>
        <h3 className="font-bold text-lg line-clamp-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          {course.title}
        </h3>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {course.description}
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="font-medium">{course.instructor_name}</span>
          {course.duration && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{course.duration}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Link to={`/courses/${course.id}`} className="w-full">
          <Button className="w-full button-3d shadow-3d-sm bg-gradient-to-r from-primary to-secondary border-0 hover:shadow-glow">
            View Course
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
