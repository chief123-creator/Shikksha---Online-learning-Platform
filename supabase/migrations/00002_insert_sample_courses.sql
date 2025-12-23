/*
# Insert Sample Courses

Insert 20 sample courses for the learning platform with complete details.
*/

INSERT INTO courses (title, description, instructor_name, instructor_bio, category, difficulty_level, duration, rating, thumbnail_url, banner_url, what_you_learn, curriculum) VALUES

('Full Stack Web Development', 'Master the complete web development stack from frontend to backend. Learn HTML, CSS, JavaScript, React, Node.js, and databases to build modern web applications.', 'Sarah Johnson', 'Senior Full Stack Developer with 10+ years of experience at top tech companies.', 'Tech', 'Intermediate', '12 weeks', 4.8, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200', 
ARRAY['Build full-stack web applications', 'Master React and Node.js', 'Work with databases', 'Deploy applications to production'],
'[{"title": "Introduction to Web Development", "lessons": ["HTML Basics", "CSS Fundamentals", "JavaScript Essentials"]}, {"title": "Frontend Development", "lessons": ["React Components", "State Management", "Routing"]}, {"title": "Backend Development", "lessons": ["Node.js Basics", "Express Framework", "RESTful APIs"]}, {"title": "Database Integration", "lessons": ["SQL Fundamentals", "MongoDB Basics", "Database Design"]}]'::jsonb),

('Python for Beginners', 'Start your programming journey with Python. Learn the fundamentals of programming, data structures, and problem-solving techniques.', 'Michael Chen', 'Python expert and educator with a passion for teaching beginners.', 'Tech', 'Beginner', '8 weeks', 4.9, 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800', 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=1200',
ARRAY['Python syntax and basics', 'Data structures and algorithms', 'Object-oriented programming', 'Build real-world projects'],
'[{"title": "Python Basics", "lessons": ["Variables and Data Types", "Control Flow", "Functions"]}, {"title": "Data Structures", "lessons": ["Lists and Tuples", "Dictionaries", "Sets"]}, {"title": "OOP Concepts", "lessons": ["Classes and Objects", "Inheritance", "Polymorphism"]}]'::jsonb),

('Data Science with Python', 'Dive into data science using Python. Learn data analysis, visualization, and machine learning fundamentals.', 'Dr. Emily Rodriguez', 'Data Scientist with PhD in Statistics and 8 years of industry experience.', 'Tech', 'Intermediate', '10 weeks', 4.7, 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200',
ARRAY['Data analysis with Pandas', 'Data visualization with Matplotlib', 'Statistical analysis', 'Introduction to machine learning'],
'[{"title": "Data Analysis", "lessons": ["Pandas Basics", "Data Cleaning", "Exploratory Analysis"]}, {"title": "Visualization", "lessons": ["Matplotlib", "Seaborn", "Interactive Plots"]}, {"title": "Statistics", "lessons": ["Descriptive Statistics", "Hypothesis Testing", "Regression"]}]'::jsonb),

('Machine Learning A-Z', 'Comprehensive machine learning course covering supervised and unsupervised learning, neural networks, and deep learning.', 'David Kumar', 'ML Engineer at leading AI company with multiple research publications.', 'Tech', 'Advanced', '14 weeks', 4.8, 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800', 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200',
ARRAY['Supervised learning algorithms', 'Unsupervised learning techniques', 'Neural networks and deep learning', 'Real-world ML projects'],
'[{"title": "Supervised Learning", "lessons": ["Linear Regression", "Classification", "Decision Trees"]}, {"title": "Unsupervised Learning", "lessons": ["Clustering", "Dimensionality Reduction", "Anomaly Detection"]}, {"title": "Deep Learning", "lessons": ["Neural Networks", "CNNs", "RNNs"]}]'::jsonb),

('Artificial Intelligence Fundamentals', 'Explore the foundations of AI including search algorithms, knowledge representation, and intelligent agents.', 'Prof. James Wilson', 'AI researcher and professor with 15 years of teaching experience.', 'Tech', 'Intermediate', '10 weeks', 4.6, 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200',
ARRAY['AI concepts and history', 'Search algorithms', 'Knowledge representation', 'Intelligent agents'],
'[{"title": "AI Basics", "lessons": ["Introduction to AI", "Problem Solving", "Search Strategies"]}, {"title": "Knowledge Systems", "lessons": ["Logic", "Reasoning", "Expert Systems"]}, {"title": "Modern AI", "lessons": ["Machine Learning Integration", "Natural Language Processing", "Computer Vision"]}]'::jsonb),

('Java Programming Masterclass', 'Complete Java programming course from basics to advanced topics including OOP, collections, and multithreading.', 'Robert Martinez', 'Senior Java Developer with 12 years of enterprise application development.', 'Tech', 'Intermediate', '12 weeks', 4.7, 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200',
ARRAY['Java fundamentals', 'Object-oriented programming', 'Collections framework', 'Multithreading and concurrency'],
'[{"title": "Java Basics", "lessons": ["Syntax", "Data Types", "Control Structures"]}, {"title": "OOP in Java", "lessons": ["Classes", "Inheritance", "Interfaces"]}, {"title": "Advanced Topics", "lessons": ["Collections", "Streams", "Concurrency"]}]'::jsonb),

('C++ for Competitive Programming', 'Master C++ for competitive programming and technical interviews. Learn algorithms, data structures, and problem-solving.', 'Alex Thompson', 'Competitive programmer with multiple ICPC medals and Google Code Jam finalist.', 'Tech', 'Advanced', '10 weeks', 4.9, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800', 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200',
ARRAY['C++ STL mastery', 'Advanced algorithms', 'Competitive programming techniques', 'Problem-solving strategies'],
'[{"title": "C++ Fundamentals", "lessons": ["Syntax", "Pointers", "STL"]}, {"title": "Algorithms", "lessons": ["Sorting", "Searching", "Graph Algorithms"]}, {"title": "Advanced Topics", "lessons": ["Dynamic Programming", "Segment Trees", "Advanced Data Structures"]}]'::jsonb),

('UI/UX Design Bootcamp', 'Learn user interface and user experience design principles. Create beautiful, user-friendly designs for web and mobile.', 'Jessica Lee', 'Lead UX Designer at Fortune 500 company with award-winning portfolio.', 'Design', 'Beginner', '8 weeks', 4.8, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200',
ARRAY['Design thinking process', 'User research methods', 'Wireframing and prototyping', 'Visual design principles'],
'[{"title": "UX Fundamentals", "lessons": ["User Research", "Personas", "User Flows"]}, {"title": "UI Design", "lessons": ["Typography", "Color Theory", "Layout"]}, {"title": "Tools", "lessons": ["Figma", "Adobe XD", "Prototyping"]}]'::jsonb),

('Graphic Design with Canva', 'Create stunning graphics for social media, marketing, and branding using Canva. No prior design experience needed.', 'Maria Garcia', 'Freelance graphic designer with 7 years of experience and 500+ client projects.', 'Design', 'Beginner', '6 weeks', 4.6, 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800', 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200',
ARRAY['Canva interface mastery', 'Social media graphics', 'Brand identity design', 'Marketing materials'],
'[{"title": "Getting Started", "lessons": ["Canva Basics", "Templates", "Elements"]}, {"title": "Social Media", "lessons": ["Instagram Posts", "Facebook Covers", "Pinterest Pins"]}, {"title": "Branding", "lessons": ["Logos", "Business Cards", "Presentations"]}]'::jsonb),

('Digital Marketing Complete Course', 'Master digital marketing including SEO, social media marketing, email marketing, and analytics.', 'Chris Anderson', 'Digital marketing strategist with 10+ years helping brands grow online.', 'Marketing', 'Intermediate', '10 weeks', 4.7, 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200',
ARRAY['SEO fundamentals', 'Social media strategy', 'Email marketing campaigns', 'Analytics and reporting'],
'[{"title": "SEO", "lessons": ["Keyword Research", "On-Page SEO", "Link Building"]}, {"title": "Social Media", "lessons": ["Content Strategy", "Paid Advertising", "Community Management"]}, {"title": "Analytics", "lessons": ["Google Analytics", "Conversion Tracking", "ROI Measurement"]}]'::jsonb),

('SEO Mastery', 'Become an SEO expert. Learn advanced techniques to rank websites higher in search engines and drive organic traffic.', 'Daniel Brown', 'SEO consultant who has helped 100+ businesses achieve first-page rankings.', 'Marketing', 'Advanced', '8 weeks', 4.8, 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800', 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=1200',
ARRAY['Advanced keyword research', 'Technical SEO', 'Link building strategies', 'Local SEO'],
'[{"title": "Technical SEO", "lessons": ["Site Structure", "Page Speed", "Mobile Optimization"]}, {"title": "Content SEO", "lessons": ["Content Strategy", "On-Page Optimization", "Featured Snippets"]}, {"title": "Off-Page SEO", "lessons": ["Link Building", "Brand Mentions", "Authority Building"]}]'::jsonb),

('Cybersecurity Basics', 'Learn the fundamentals of cybersecurity including network security, cryptography, and ethical hacking.', 'Kevin Zhang', 'Certified Ethical Hacker and security consultant with 8 years of experience.', 'Tech', 'Beginner', '8 weeks', 4.7, 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800', 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200',
ARRAY['Network security fundamentals', 'Cryptography basics', 'Ethical hacking techniques', 'Security best practices'],
'[{"title": "Security Fundamentals", "lessons": ["CIA Triad", "Threat Landscape", "Risk Management"]}, {"title": "Network Security", "lessons": ["Firewalls", "VPNs", "Intrusion Detection"]}, {"title": "Ethical Hacking", "lessons": ["Penetration Testing", "Vulnerability Assessment", "Security Tools"]}]'::jsonb),

('Cloud Computing with AWS', 'Master Amazon Web Services. Learn to deploy, manage, and scale applications in the cloud.', 'Lisa Wang', 'AWS Solutions Architect with multiple certifications and cloud migration expertise.', 'Tech', 'Intermediate', '10 weeks', 4.8, 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200',
ARRAY['AWS core services', 'Cloud architecture', 'Deployment and scaling', 'Cost optimization'],
'[{"title": "AWS Basics", "lessons": ["EC2", "S3", "RDS"]}, {"title": "Architecture", "lessons": ["VPC", "Load Balancing", "Auto Scaling"]}, {"title": "Advanced Services", "lessons": ["Lambda", "CloudFormation", "Security"]}]'::jsonb),

('React.js Complete Guide', 'Master React.js from basics to advanced concepts. Build modern, scalable web applications with React.', 'Tom Harris', 'Frontend architect specializing in React with contributions to open-source projects.', 'Tech', 'Intermediate', '10 weeks', 4.9, 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200',
ARRAY['React fundamentals', 'Hooks and state management', 'React Router', 'Performance optimization'],
'[{"title": "React Basics", "lessons": ["Components", "Props", "State"]}, {"title": "Advanced Concepts", "lessons": ["Hooks", "Context API", "Custom Hooks"]}, {"title": "Real-World Apps", "lessons": ["Routing", "API Integration", "Deployment"]}]'::jsonb),

('Flutter App Development', 'Build beautiful native mobile apps for iOS and Android using Flutter and Dart.', 'Nina Patel', 'Mobile developer with 50+ published apps and Flutter community contributor.', 'Tech', 'Intermediate', '12 weeks', 4.7, 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800', 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200',
ARRAY['Flutter framework', 'Dart programming', 'UI design in Flutter', 'App deployment'],
'[{"title": "Flutter Basics", "lessons": ["Dart Language", "Widgets", "Layouts"]}, {"title": "Advanced Flutter", "lessons": ["State Management", "Navigation", "Animations"]}, {"title": "Publishing", "lessons": ["Testing", "App Store", "Google Play"]}]'::jsonb),

('Android Development with Kotlin', 'Create native Android apps using Kotlin. Learn Android SDK, Material Design, and modern development practices.', 'Ryan Foster', 'Senior Android developer at leading mobile company with 10+ years experience.', 'Tech', 'Intermediate', '12 weeks', 4.8, 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800', 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=1200',
ARRAY['Kotlin programming', 'Android SDK', 'Material Design', 'App architecture'],
'[{"title": "Kotlin Basics", "lessons": ["Syntax", "OOP in Kotlin", "Coroutines"]}, {"title": "Android Development", "lessons": ["Activities", "Fragments", "RecyclerView"]}, {"title": "Advanced Topics", "lessons": ["MVVM", "Room Database", "Retrofit"]}]'::jsonb),

('iOS App Development', 'Build iOS apps using Swift and SwiftUI. Learn Apple development ecosystem and App Store publishing.', 'Sophie Turner', 'iOS developer with multiple featured apps on the App Store.', 'Tech', 'Intermediate', '12 weeks', 4.7, 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=800', 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=1200',
ARRAY['Swift programming', 'SwiftUI framework', 'iOS design patterns', 'App Store submission'],
'[{"title": "Swift Basics", "lessons": ["Syntax", "Optionals", "Protocols"]}, {"title": "SwiftUI", "lessons": ["Views", "State Management", "Navigation"]}, {"title": "iOS Features", "lessons": ["Core Data", "Networking", "Push Notifications"]}]'::jsonb),

('Blockchain & Web3 Basics', 'Understand blockchain technology, cryptocurrencies, and Web3 development. Build decentralized applications.', 'Marcus Johnson', 'Blockchain developer and consultant working on DeFi and NFT projects.', 'Tech', 'Advanced', '10 weeks', 4.6, 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800', 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200',
ARRAY['Blockchain fundamentals', 'Smart contracts', 'Web3 development', 'DeFi and NFTs'],
'[{"title": "Blockchain Basics", "lessons": ["How Blockchain Works", "Cryptocurrencies", "Consensus Mechanisms"]}, {"title": "Smart Contracts", "lessons": ["Solidity", "Ethereum", "Testing"]}, {"title": "Web3", "lessons": ["DApps", "Web3.js", "IPFS"]}]'::jsonb),

('Business Analytics', 'Learn to analyze business data, create reports, and make data-driven decisions using Excel, SQL, and BI tools.', 'Amanda White', 'Business analyst with MBA and 12 years of experience in Fortune 500 companies.', 'Business', 'Intermediate', '8 weeks', 4.7, 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200',
ARRAY['Data analysis with Excel', 'SQL for business', 'Business intelligence tools', 'Data visualization'],
'[{"title": "Excel Mastery", "lessons": ["Formulas", "Pivot Tables", "Data Analysis"]}, {"title": "SQL", "lessons": ["Queries", "Joins", "Aggregations"]}, {"title": "BI Tools", "lessons": ["Tableau", "Power BI", "Dashboards"]}]'::jsonb),

('Communication & Soft Skills', 'Develop essential soft skills including communication, leadership, teamwork, and emotional intelligence.', 'Dr. Patricia Moore', 'Executive coach and organizational psychologist with 20 years of experience.', 'Personal Development', 'Beginner', '6 weeks', 4.8, 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200',
ARRAY['Effective communication', 'Leadership skills', 'Team collaboration', 'Emotional intelligence'],
'[{"title": "Communication", "lessons": ["Active Listening", "Public Speaking", "Written Communication"]}, {"title": "Leadership", "lessons": ["Leadership Styles", "Motivation", "Conflict Resolution"]}, {"title": "Emotional Intelligence", "lessons": ["Self-Awareness", "Empathy", "Relationship Management"]}]'::jsonb);