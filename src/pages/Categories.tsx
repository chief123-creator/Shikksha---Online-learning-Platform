import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CourseCard } from '@/components/courses/CourseCard';
import { getAllCourses, getCoursesByCategory } from '@/db/api';
import type { Course } from '@/types/types';
import { Card, CardContent } from '@/components/ui/card';
import { Code, Briefcase, Palette, TrendingUp, Heart } from 'lucide-react';

const categories = [
  { name: 'Tech', icon: Code, color: 'text-blue-600', bgColor: 'bg-blue-50 dark:bg-blue-950' },
  { name: 'Business', icon: Briefcase, color: 'text-green-600', bgColor: 'bg-green-50 dark:bg-green-950' },
  { name: 'Design', icon: Palette, color: 'text-purple-600', bgColor: 'bg-purple-50 dark:bg-purple-950' },
  { name: 'Marketing', icon: TrendingUp, color: 'text-orange-600', bgColor: 'bg-orange-50 dark:bg-orange-950' },
  { name: 'Personal Development', icon: Heart, color: 'text-pink-600', bgColor: 'bg-pink-50 dark:bg-pink-950' },
];

export default function Categories() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || '';

  useEffect(() => {
    const loadCourses = async () => {
      setLoading(true);
      let coursesData: Course[];
      
      if (selectedCategory) {
        coursesData = await getCoursesByCategory(selectedCategory);
      } else {
        coursesData = await getAllCourses();
      }
      
      setCourses(coursesData);
      setLoading(false);
    };

    loadCourses();
  }, [selectedCategory]);

  const handleCategoryClick = (categoryName: string) => {
    if (selectedCategory === categoryName) {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryName });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="gradient-hero text-primary-foreground py-12 xl:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-64 h-64 bg-white rounded-full blur-3xl float-animation" />
          <div className="absolute bottom-10 right-20 w-72 h-72 bg-white rounded-full blur-3xl float-animation" style={{ animationDelay: '2s' }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-3xl xl:text-5xl font-bold mb-4 drop-shadow-lg">Browse by Category</h1>
          <p className="text-lg opacity-90">
            Find courses that match your interests and career goals
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Card
                key={category.name}
                className={`cursor-pointer card-3d shadow-3d-md border-0 ${
                  selectedCategory === category.name ? 'ring-2 ring-primary shadow-glow' : ''
                }`}
                onClick={() => handleCategoryClick(category.name)}
              >
                <CardContent className={`flex flex-col items-center justify-center p-6 xl:p-8 text-center ${category.bgColor}`}>
                  <div className="p-3 rounded-xl bg-white/50 dark:bg-black/20 mb-4 shadow-inner-3d">
                    <category.icon className={`h-12 w-12 xl:h-16 xl:w-16 ${category.color}`} />
                  </div>
                  <h3 className="font-semibold text-sm xl:text-base">{category.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">
            {selectedCategory ? `${selectedCategory} Courses` : 'All Courses'}
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-card rounded-lg overflow-hidden border-0 shadow-3d-md">
                  <div className="aspect-video bg-muted animate-pulse" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-muted rounded animate-pulse" />
                    <div className="h-6 bg-muted rounded animate-pulse" />
                    <div className="h-4 bg-muted rounded animate-pulse w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">
                No courses found in this category
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
