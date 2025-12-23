export type UserRole = 'user' | 'admin';

export interface Profile {
  id: string;
  email: string | null;
  username: string;
  full_name: string | null;
  role: UserRole;
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string | null;
  instructor_name: string;
  instructor_bio: string | null;
  category: string;
  difficulty_level: string;
  duration: string | null;
  rating: number;
  thumbnail_url: string | null;
  banner_url: string | null;
  what_you_learn: string[] | null;
  curriculum: CurriculumSection[] | null;
  created_at: string;
}

export interface CurriculumSection {
  title: string;
  lessons: string[];
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  progress: number;
  enrolled_at: string;
  last_accessed_at: string;
}

export interface EnrollmentWithCourse extends Enrollment {
  course: Course;
}
