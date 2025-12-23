# Shiksa Online Learning Platform Requirements Document

## 1. Website Overview

### 1.1 Website Name\nShiksa

### 1.2 Website Description
A fully functional, modern online learning platform similar to Coursera or Udemy, enabling users to browse courses, enroll in learning programs, and track their progress.
\n### 1.3 Website Tagline
Learn. Grow. Succeed.
\n## 2. Core Features\n
### 2.1 Navigation System
- Logo display (Shiksa)
- Navigation menu: Home, Courses, Categories, About Us, My Learning\n- User authentication: Login / Sign Up
- Course search functionality\n- Language selector dropdown (top-right corner)

### 2.2 Home Page
- Hero section with headline: 'Upgrade Your Skills with Shiksa'\n- Call-to-action buttons: 'Explore Courses' and 'Join for Free'
- Featured courses display (cards with image, title, rating, enroll button)
- Categories section: Tech, Business, Design, Marketing, Personal Development
- Student testimonials section\n- Footer with About Shiksa, Contact, Privacy Policy, Terms & Conditions, and social media icons

### 2.3 Authentication System
**Login Page:**
- Email input field
- Password input field
- Login button
- 'Forgot Password?' link
- OSS Google login option
\n**Sign Up Page:**
- Full Name input field
- Email input field
- Password input field
- Confirm Password input field
- Create Account button\n
### 2.4 Courses Page
- Grid layout displaying 20 courses
- Each course card includes: thumbnail image, course title, instructor name, rating, short description, 'View Course' button

### 2.5 Course Detail Page\n- Course title and banner image\n- Instructor name and bio\n- Course description
- 'What you'll learn' section (bullet points)
- Course curriculum (expandable lessons)
- Course duration and difficulty level
- 'Enroll Now' button (changes to 'Start Learning' after enrollment)

### 2.6 Enrollment System
- Login required for enrollment
- Enrolled courses appear in My Learning page\n- Enroll button status changes to 'Enrolled' after enrollment

### 2.7 My Learning Page
- Display all enrolled courses
- Progress bar for each course
- 'Continue Learning' button for each course

### 2.8 Multi-Language Support
- Language selector in navigation bar with flag icons
- Supported languages: English, Spanish, French, German, Chinese (Simplified), Japanese, Arabic, Hindi\n- All interface text, navigation menus, buttons, and system messages adapt to selected language
- Course titles and descriptions display in selected language (if translation available)
- User language preference saved in profile settings
- Automatic language detection based on browser settings on first visit

## 3. Course Content

### 3.1 20 Sample Courses
1. Full Stack Web Development
2. Python for Beginners
3. Data Science with Python
4. Machine Learning A–Z
5. Artificial Intelligence Fundamentals\n6. Java Programming Masterclass
7. C++ for Competitive Programming
8. UI/UX Design Bootcamp
9. Graphic Design with Canva
10. Digital Marketing Complete Course
11. SEO Mastery
12. Cybersecurity Basics
13. Cloud Computing with AWS
14. React.js Complete Guide
15. Flutter App Development
16. Android Development with Kotlin
17. iOS App Development
18. Blockchain & Web3 Basics
19. Business Analytics
20. Communication & Soft Skills\n
## 4. Design Style

### 4.1 Color Scheme
- Primary colors: soft pastel blue (#E3F2FD) and pure white (#FFFFFF)
- Secondary colors: light lavender (#F3E5F5) and mint green (#E8F5E9)
- Accent colors: gentle coral (#FFCCBC) for call-to-action elements\n- Background: gradient from light cream (#FFF9E6) to soft sky blue (#E1F5FE)

### 4.2 Typography
- Modern sans-serif font family with medium weight for enhanced 3D depth perception
- Text shadows for subtle elevation effect

### 4.3 Visual Details
- 3D card design with layered depth using CSS transforms and perspective
- Elevated shadows with multiple layers (08px 16px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.06))
- 3D button effects with raised appearance and press-down animation on click
- Smooth parallax scrolling effects for hero section
- Floating animation for course cards on hover with 3D rotation (rotateX and rotateY)
- Glassmorphism effect on navigation bar with frosted glass appearance
- Rounded corners with 16px radius for enhanced soft 3D feel
- Gradient overlays on cards creating depth illusion
- 3D icon designs with isometric perspective\n
### 4.4 3D Background Elements
- Animated 3D geometric shapes (floating cubes, spheres, and pyramids) rendered with CSS 3D transforms or WebGL, slowly rotating and moving across the background
- Particle system with interconnected nodes creating a futuristic network effect in the background
- 3D grid floor with perspective vanishing point creating depth illusion beneath content sections
- Holographic light beams and glowing lines moving diagonally across the background
- Low-poly 3D landscape with mountains or waves in the far background with subtle animation
- Depth layers with foreground, midground, and background 3D elements creating parallax effect on scroll\n
### 4.5 Layout Approach
- Responsive grid system with 3D perspective transforms adapting to desktop, tablet, and mobile devices
- Card-based layout with stacked 3D layers and z-axis spacing
- Clear visual hierarchy using elevation levels and 3D depth cues
- Spacious layout with generous padding to emphasize floating 3D elements