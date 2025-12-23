import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CourseCard } from '@/components/courses/CourseCard';
import { getAllCourses, searchCourses } from '@/db/api';
import type { Course } from '@/types/types';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    const loadCourses = async () => {
      setLoading(true);
      let coursesData: Course[];
      
      if (searchQuery) {
        coursesData = await searchCourses(searchQuery);
      } else {
        coursesData = await getAllCourses();
      }
      
      setCourses(coursesData);
      setLoading(false);
    };

    loadCourses();
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      setSearchParams({ search: localSearch.trim() });
    } else {
      setSearchParams({});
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
          <h1 className="text-3xl xl:text-5xl font-bold mb-4 drop-shadow-lg">Explore Courses</h1>
          <p className="text-lg opacity-90 mb-6">
            Discover thousands of courses to help you achieve your goals
          </p>
          
          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for courses..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="pl-12 h-12 text-foreground shadow-3d-md border-0 bg-white/90 dark:bg-card/90"
              />
            </div>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {searchQuery && (
          <div className="mb-6">
            <p className="text-muted-foreground">
              {loading ? 'Searching...' : `Found ${courses.length} course${courses.length !== 1 ? 's' : ''} for "${searchQuery}"`}
            </p>
          </div>
        )}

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
              {searchQuery ? 'No courses found matching your search' : 'No courses available'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
