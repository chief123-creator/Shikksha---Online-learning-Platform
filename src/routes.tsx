import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Categories from './pages/Categories';
import About from './pages/About';
import MyLearning from './pages/MyLearning';
import Profile from './pages/Profile';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <Home />
  },
  {
    name: 'Courses',
    path: '/courses',
    element: <Courses />
  },
  {
    name: 'Course Detail',
    path: '/courses/:id',
    element: <CourseDetail />,
    visible: false
  },
  {
    name: 'Categories',
    path: '/categories',
    element: <Categories />
  },
  {
    name: 'About',
    path: '/about',
    element: <About />
  },
  {
    name: 'My Learning',
    path: '/my-learning',
    element: <MyLearning />,
    visible: false
  },
  {
    name: 'Profile',
    path: '/profile',
    element: <Profile />,
    visible: false
  },
  {
    name: 'Login',
    path: '/login',
    element: <Login />,
    visible: false
  },
  {
    name: 'Sign Up',
    path: '/signup',
    element: <SignUp />,
    visible: false
  }
];

export default routes;
