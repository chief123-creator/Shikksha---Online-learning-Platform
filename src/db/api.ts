import { supabase } from './supabase';
import type { Course, Enrollment, EnrollmentWithCourse, Profile } from '@/types/types';

// Profile APIs
export const getProfile = async (userId: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
  return data;
};

export const updateProfile = async (userId: string, updates: Partial<Profile>): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error updating profile:', error);
    return null;
  }
  return data;
};

// Course APIs
export const getAllCourses = async (): Promise<Course[]> => {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching courses:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
};

export const getCourseById = async (courseId: string): Promise<Course | null> => {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .eq('id', courseId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching course:', error);
    return null;
  }
  return data;
};

export const getCoursesByCategory = async (category: string): Promise<Course[]> => {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .eq('category', category)
    .order('rating', { ascending: false });

  if (error) {
    console.error('Error fetching courses by category:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
};

export const searchCourses = async (query: string): Promise<Course[]> => {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .or(`title.ilike.%${query}%,description.ilike.%${query}%,instructor_name.ilike.%${query}%`)
    .order('rating', { ascending: false });

  if (error) {
    console.error('Error searching courses:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
};

export const getFeaturedCourses = async (limit = 6): Promise<Course[]> => {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('rating', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching featured courses:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
};

// Enrollment APIs
export const enrollInCourse = async (userId: string, courseId: string): Promise<Enrollment | null> => {
  const { data, error } = await supabase
    .from('enrollments')
    .insert({
      user_id: userId,
      course_id: courseId,
      progress: 0
    })
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error enrolling in course:', error);
    return null;
  }
  return data;
};

export const getEnrollment = async (userId: string, courseId: string): Promise<Enrollment | null> => {
  const { data, error } = await supabase
    .from('enrollments')
    .select('*')
    .eq('user_id', userId)
    .eq('course_id', courseId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching enrollment:', error);
    return null;
  }
  return data;
};

export const getUserEnrollments = async (userId: string): Promise<EnrollmentWithCourse[]> => {
  const { data, error } = await supabase
    .from('enrollments')
    .select(`
      *,
      course:courses(*)
    `)
    .eq('user_id', userId)
    .order('last_accessed_at', { ascending: false });

  if (error) {
    console.error('Error fetching user enrollments:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
};

export const updateEnrollmentProgress = async (
  enrollmentId: string,
  progress: number
): Promise<Enrollment | null> => {
  const { data, error } = await supabase
    .from('enrollments')
    .update({
      progress,
      last_accessed_at: new Date().toISOString()
    })
    .eq('id', enrollmentId)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error updating enrollment progress:', error);
    return null;
  }
  return data;
};

export const unenrollFromCourse = async (userId: string, courseId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('enrollments')
    .delete()
    .eq('user_id', userId)
    .eq('course_id', courseId);

  if (error) {
    console.error('Error unenrolling from course:', error);
    return false;
  }
  return true;
};
