export type Language = 'en' | 'es' | 'fr' | 'de' | 'zh' | 'ja' | 'ar';

export interface Translations {
  // Header
  home: string;
  courses: string;
  categories: string;
  aboutUs: string;
  myLearning: string;
  searchCourses: string;
  login: string;
  signUp: string;
  logout: string;
  profile: string;
  
  // Hero Section
  heroTitle: string;
  heroTagline: string;
  heroDescription: string;
  exploreCourses: string;
  joinFree: string;
  
  // Featured Courses
  featuredCourses: string;
  featuredCoursesDesc: string;
  viewAllCourses: string;
  
  // Categories
  browseByCategory: string;
  browseCategoryDesc: string;
  tech: string;
  business: string;
  design: string;
  marketing: string;
  personalDevelopment: string;
  
  // Testimonials
  whatStudentsSay: string;
  testimonialsDesc: string;
  
  // CTA
  readyToLearn: string;
  ctaDescription: string;
  getStartedNow: string;
  
  // Course Card
  enrollNow: string;
  enrolled: string;
  viewCourse: string;
  continuelearning: string;
  
  // Footer
  aboutShiksa: string;
  contact: string;
  privacyPolicy: string;
  termsConditions: string;
  allRightsReserved: string;
  
  // Auth
  emailAddress: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  username: string;
  forgotPassword: string;
  createAccount: string;
  alreadyHaveAccount: string;
  dontHaveAccount: string;
  
  // Course Details
  whatYouLearn: string;
  courseCurriculum: string;
  instructor: string;
  duration: string;
  difficulty: string;
  startLearning: string;
  
  // Difficulty Levels
  beginner: string;
  intermediate: string;
  advanced: string;
  
  // Messages
  loginRequired: string;
  enrollmentSuccess: string;
  enrollmentError: string;
  
  // Common
  loading: string;
  noCoursesFound: string;
  searchResults: string;
  allCourses: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Header
    home: 'Home',
    courses: 'Courses',
    categories: 'Categories',
    aboutUs: 'About Us',
    myLearning: 'My Learning',
    searchCourses: 'Search courses...',
    login: 'Login',
    signUp: 'Sign Up',
    logout: 'Logout',
    profile: 'Profile',
    
    // Hero Section
    heroTitle: 'Upgrade Your Skills with Shiksa',
    heroTagline: 'Learn. Grow. Succeed.',
    heroDescription: 'Join thousands of learners worldwide and master new skills with expert-led courses',
    exploreCourses: 'Explore Courses',
    joinFree: 'Join for Free',
    
    // Featured Courses
    featuredCourses: 'Featured Courses',
    featuredCoursesDesc: 'Discover our most popular courses and start learning today',
    viewAllCourses: 'View All Courses',
    
    // Categories
    browseByCategory: 'Browse by Category',
    browseCategoryDesc: 'Find the perfect course for your learning goals',
    tech: 'Tech',
    business: 'Business',
    design: 'Design',
    marketing: 'Marketing',
    personalDevelopment: 'Personal Development',
    
    // Testimonials
    whatStudentsSay: 'What Our Students Say',
    testimonialsDesc: 'Join thousands of satisfied learners who have transformed their careers',
    
    // CTA
    readyToLearn: 'Ready to Start Learning?',
    ctaDescription: 'Join Shiksa today and get access to thousands of courses taught by expert instructors',
    getStartedNow: 'Get Started Now',
    
    // Course Card
    enrollNow: 'Enroll Now',
    enrolled: 'Enrolled',
    viewCourse: 'View Course',
    continuelearning: 'Continue Learning',
    
    // Footer
    aboutShiksa: 'About Shiksa',
    contact: 'Contact',
    privacyPolicy: 'Privacy Policy',
    termsConditions: 'Terms & Conditions',
    allRightsReserved: 'All rights reserved',
    
    // Auth
    emailAddress: 'Email Address',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    fullName: 'Full Name',
    username: 'Username',
    forgotPassword: 'Forgot Password?',
    createAccount: 'Create Account',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    
    // Course Details
    whatYouLearn: "What you'll learn",
    courseCurriculum: 'Course Curriculum',
    instructor: 'Instructor',
    duration: 'Duration',
    difficulty: 'Difficulty',
    startLearning: 'Start Learning',
    
    // Difficulty Levels
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    
    // Messages
    loginRequired: 'Please login to enroll in courses',
    enrollmentSuccess: 'Successfully enrolled in course!',
    enrollmentError: 'Failed to enroll in course',
    
    // Common
    loading: 'Loading...',
    noCoursesFound: 'No courses found',
    searchResults: 'Search results for',
    allCourses: 'All Courses',
  },
  
  es: {
    // Header
    home: 'Inicio',
    courses: 'Cursos',
    categories: 'Categorías',
    aboutUs: 'Sobre Nosotros',
    myLearning: 'Mi Aprendizaje',
    searchCourses: 'Buscar cursos...',
    login: 'Iniciar Sesión',
    signUp: 'Registrarse',
    logout: 'Cerrar Sesión',
    profile: 'Perfil',
    
    // Hero Section
    heroTitle: 'Mejora tus Habilidades con Shiksa',
    heroTagline: 'Aprende. Crece. Triunfa.',
    heroDescription: 'Únete a miles de estudiantes en todo el mundo y domina nuevas habilidades con cursos dirigidos por expertos',
    exploreCourses: 'Explorar Cursos',
    joinFree: 'Únete Gratis',
    
    // Featured Courses
    featuredCourses: 'Cursos Destacados',
    featuredCoursesDesc: 'Descubre nuestros cursos más populares y comienza a aprender hoy',
    viewAllCourses: 'Ver Todos los Cursos',
    
    // Categories
    browseByCategory: 'Explorar por Categoría',
    browseCategoryDesc: 'Encuentra el curso perfecto para tus objetivos de aprendizaje',
    tech: 'Tecnología',
    business: 'Negocios',
    design: 'Diseño',
    marketing: 'Marketing',
    personalDevelopment: 'Desarrollo Personal',
    
    // Testimonials
    whatStudentsSay: 'Lo que Dicen Nuestros Estudiantes',
    testimonialsDesc: 'Únete a miles de estudiantes satisfechos que han transformado sus carreras',
    
    // CTA
    readyToLearn: '¿Listo para Comenzar a Aprender?',
    ctaDescription: 'Únete a Shiksa hoy y obtén acceso a miles de cursos impartidos por instructores expertos',
    getStartedNow: 'Comenzar Ahora',
    
    // Course Card
    enrollNow: 'Inscribirse Ahora',
    enrolled: 'Inscrito',
    viewCourse: 'Ver Curso',
    continuelearning: 'Continuar Aprendiendo',
    
    // Footer
    aboutShiksa: 'Acerca de Shiksa',
    contact: 'Contacto',
    privacyPolicy: 'Política de Privacidad',
    termsConditions: 'Términos y Condiciones',
    allRightsReserved: 'Todos los derechos reservados',
    
    // Auth
    emailAddress: 'Correo Electrónico',
    password: 'Contraseña',
    confirmPassword: 'Confirmar Contraseña',
    fullName: 'Nombre Completo',
    username: 'Nombre de Usuario',
    forgotPassword: '¿Olvidaste tu Contraseña?',
    createAccount: 'Crear Cuenta',
    alreadyHaveAccount: '¿Ya tienes una cuenta?',
    dontHaveAccount: '¿No tienes una cuenta?',
    
    // Course Details
    whatYouLearn: 'Lo que aprenderás',
    courseCurriculum: 'Plan de Estudios',
    instructor: 'Instructor',
    duration: 'Duración',
    difficulty: 'Dificultad',
    startLearning: 'Comenzar a Aprender',
    
    // Difficulty Levels
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
    
    // Messages
    loginRequired: 'Por favor inicia sesión para inscribirte en cursos',
    enrollmentSuccess: '¡Inscripción exitosa en el curso!',
    enrollmentError: 'Error al inscribirse en el curso',
    
    // Common
    loading: 'Cargando...',
    noCoursesFound: 'No se encontraron cursos',
    searchResults: 'Resultados de búsqueda para',
    allCourses: 'Todos los Cursos',
  },
  
  fr: {
    // Header
    home: 'Accueil',
    courses: 'Cours',
    categories: 'Catégories',
    aboutUs: 'À Propos',
    myLearning: 'Mon Apprentissage',
    searchCourses: 'Rechercher des cours...',
    login: 'Connexion',
    signUp: "S'inscrire",
    logout: 'Déconnexion',
    profile: 'Profil',
    
    // Hero Section
    heroTitle: 'Améliorez vos Compétences avec Shiksa',
    heroTagline: 'Apprendre. Grandir. Réussir.',
    heroDescription: 'Rejoignez des milliers d\'apprenants dans le monde et maîtrisez de nouvelles compétences avec des cours dirigés par des experts',
    exploreCourses: 'Explorer les Cours',
    joinFree: 'Rejoindre Gratuitement',
    
    // Featured Courses
    featuredCourses: 'Cours en Vedette',
    featuredCoursesDesc: 'Découvrez nos cours les plus populaires et commencez à apprendre aujourd\'hui',
    viewAllCourses: 'Voir Tous les Cours',
    
    // Categories
    browseByCategory: 'Parcourir par Catégorie',
    browseCategoryDesc: 'Trouvez le cours parfait pour vos objectifs d\'apprentissage',
    tech: 'Technologie',
    business: 'Affaires',
    design: 'Design',
    marketing: 'Marketing',
    personalDevelopment: 'Développement Personnel',
    
    // Testimonials
    whatStudentsSay: 'Ce que Disent nos Étudiants',
    testimonialsDesc: 'Rejoignez des milliers d\'apprenants satisfaits qui ont transformé leur carrière',
    
    // CTA
    readyToLearn: 'Prêt à Commencer à Apprendre?',
    ctaDescription: 'Rejoignez Shiksa aujourd\'hui et accédez à des milliers de cours enseignés par des instructeurs experts',
    getStartedNow: 'Commencer Maintenant',
    
    // Course Card
    enrollNow: 'S\'inscrire Maintenant',
    enrolled: 'Inscrit',
    viewCourse: 'Voir le Cours',
    continuelearning: 'Continuer l\'Apprentissage',
    
    // Footer
    aboutShiksa: 'À Propos de Shiksa',
    contact: 'Contact',
    privacyPolicy: 'Politique de Confidentialité',
    termsConditions: 'Termes et Conditions',
    allRightsReserved: 'Tous droits réservés',
    
    // Auth
    emailAddress: 'Adresse E-mail',
    password: 'Mot de Passe',
    confirmPassword: 'Confirmer le Mot de Passe',
    fullName: 'Nom Complet',
    username: "Nom d'Utilisateur",
    forgotPassword: 'Mot de Passe Oublié?',
    createAccount: 'Créer un Compte',
    alreadyHaveAccount: 'Vous avez déjà un compte?',
    dontHaveAccount: "Vous n'avez pas de compte?",
    
    // Course Details
    whatYouLearn: 'Ce que vous apprendrez',
    courseCurriculum: 'Programme du Cours',
    instructor: 'Instructeur',
    duration: 'Durée',
    difficulty: 'Difficulté',
    startLearning: 'Commencer à Apprendre',
    
    // Difficulty Levels
    beginner: 'Débutant',
    intermediate: 'Intermédiaire',
    advanced: 'Avancé',
    
    // Messages
    loginRequired: 'Veuillez vous connecter pour vous inscrire aux cours',
    enrollmentSuccess: 'Inscription au cours réussie!',
    enrollmentError: 'Échec de l\'inscription au cours',
    
    // Common
    loading: 'Chargement...',
    noCoursesFound: 'Aucun cours trouvé',
    searchResults: 'Résultats de recherche pour',
    allCourses: 'Tous les Cours',
  },
  
  de: {
    // Header
    home: 'Startseite',
    courses: 'Kurse',
    categories: 'Kategorien',
    aboutUs: 'Über Uns',
    myLearning: 'Mein Lernen',
    searchCourses: 'Kurse suchen...',
    login: 'Anmelden',
    signUp: 'Registrieren',
    logout: 'Abmelden',
    profile: 'Profil',
    
    // Hero Section
    heroTitle: 'Verbessern Sie Ihre Fähigkeiten mit Shiksa',
    heroTagline: 'Lernen. Wachsen. Erfolg haben.',
    heroDescription: 'Schließen Sie sich Tausenden von Lernenden weltweit an und meistern Sie neue Fähigkeiten mit von Experten geleiteten Kursen',
    exploreCourses: 'Kurse Erkunden',
    joinFree: 'Kostenlos Beitreten',
    
    // Featured Courses
    featuredCourses: 'Empfohlene Kurse',
    featuredCoursesDesc: 'Entdecken Sie unsere beliebtesten Kurse und beginnen Sie heute zu lernen',
    viewAllCourses: 'Alle Kurse Anzeigen',
    
    // Categories
    browseByCategory: 'Nach Kategorie Durchsuchen',
    browseCategoryDesc: 'Finden Sie den perfekten Kurs für Ihre Lernziele',
    tech: 'Technologie',
    business: 'Geschäft',
    design: 'Design',
    marketing: 'Marketing',
    personalDevelopment: 'Persönliche Entwicklung',
    
    // Testimonials
    whatStudentsSay: 'Was Unsere Studenten Sagen',
    testimonialsDesc: 'Schließen Sie sich Tausenden zufriedener Lernender an, die ihre Karriere verändert haben',
    
    // CTA
    readyToLearn: 'Bereit zum Lernen?',
    ctaDescription: 'Treten Sie Shiksa heute bei und erhalten Sie Zugang zu Tausenden von Kursen, die von Experten unterrichtet werden',
    getStartedNow: 'Jetzt Beginnen',
    
    // Course Card
    enrollNow: 'Jetzt Einschreiben',
    enrolled: 'Eingeschrieben',
    viewCourse: 'Kurs Ansehen',
    continuelearning: 'Weiter Lernen',
    
    // Footer
    aboutShiksa: 'Über Shiksa',
    contact: 'Kontakt',
    privacyPolicy: 'Datenschutzrichtlinie',
    termsConditions: 'Geschäftsbedingungen',
    allRightsReserved: 'Alle Rechte vorbehalten',
    
    // Auth
    emailAddress: 'E-Mail-Adresse',
    password: 'Passwort',
    confirmPassword: 'Passwort Bestätigen',
    fullName: 'Vollständiger Name',
    username: 'Benutzername',
    forgotPassword: 'Passwort Vergessen?',
    createAccount: 'Konto Erstellen',
    alreadyHaveAccount: 'Haben Sie bereits ein Konto?',
    dontHaveAccount: 'Haben Sie kein Konto?',
    
    // Course Details
    whatYouLearn: 'Was Sie lernen werden',
    courseCurriculum: 'Kurslehrplan',
    instructor: 'Dozent',
    duration: 'Dauer',
    difficulty: 'Schwierigkeit',
    startLearning: 'Mit dem Lernen Beginnen',
    
    // Difficulty Levels
    beginner: 'Anfänger',
    intermediate: 'Fortgeschritten',
    advanced: 'Experte',
    
    // Messages
    loginRequired: 'Bitte melden Sie sich an, um sich für Kurse anzumelden',
    enrollmentSuccess: 'Erfolgreich für den Kurs angemeldet!',
    enrollmentError: 'Fehler bei der Kursanmeldung',
    
    // Common
    loading: 'Laden...',
    noCoursesFound: 'Keine Kurse gefunden',
    searchResults: 'Suchergebnisse für',
    allCourses: 'Alle Kurse',
  },
  
  zh: {
    // Header
    home: '首页',
    courses: '课程',
    categories: '分类',
    aboutUs: '关于我们',
    myLearning: '我的学习',
    searchCourses: '搜索课程...',
    login: '登录',
    signUp: '注册',
    logout: '退出',
    profile: '个人资料',
    
    // Hero Section
    heroTitle: '通过 Shiksa 提升您的技能',
    heroTagline: '学习。成长。成功。',
    heroDescription: '加入全球数千名学习者，通过专家指导的课程掌握新技能',
    exploreCourses: '探索课程',
    joinFree: '免费加入',
    
    // Featured Courses
    featuredCourses: '精选课程',
    featuredCoursesDesc: '发现我们最受欢迎的课程，今天就开始学习',
    viewAllCourses: '查看所有课程',
    
    // Categories
    browseByCategory: '按类别浏览',
    browseCategoryDesc: '找到适合您学习目标的完美课程',
    tech: '技术',
    business: '商业',
    design: '设计',
    marketing: '营销',
    personalDevelopment: '个人发展',
    
    // Testimonials
    whatStudentsSay: '学生评价',
    testimonialsDesc: '加入数千名满意的学习者，他们已经改变了自己的职业生涯',
    
    // CTA
    readyToLearn: '准备开始学习了吗？',
    ctaDescription: '立即加入 Shiksa，访问由专家讲师教授的数千门课程',
    getStartedNow: '立即开始',
    
    // Course Card
    enrollNow: '立即报名',
    enrolled: '已报名',
    viewCourse: '查看课程',
    continuelearning: '继续学习',
    
    // Footer
    aboutShiksa: '关于 Shiksa',
    contact: '联系我们',
    privacyPolicy: '隐私政策',
    termsConditions: '条款和条件',
    allRightsReserved: '版权所有',
    
    // Auth
    emailAddress: '电子邮件地址',
    password: '密码',
    confirmPassword: '确认密码',
    fullName: '全名',
    username: '用户名',
    forgotPassword: '忘记密码？',
    createAccount: '创建账户',
    alreadyHaveAccount: '已有账户？',
    dontHaveAccount: '还没有账户？',
    
    // Course Details
    whatYouLearn: '您将学到什么',
    courseCurriculum: '课程大纲',
    instructor: '讲师',
    duration: '时长',
    difficulty: '难度',
    startLearning: '开始学习',
    
    // Difficulty Levels
    beginner: '初级',
    intermediate: '中级',
    advanced: '高级',
    
    // Messages
    loginRequired: '请登录以报名课程',
    enrollmentSuccess: '成功报名课程！',
    enrollmentError: '报名课程失败',
    
    // Common
    loading: '加载中...',
    noCoursesFound: '未找到课程',
    searchResults: '搜索结果',
    allCourses: '所有课程',
  },
  
  ja: {
    // Header
    home: 'ホーム',
    courses: 'コース',
    categories: 'カテゴリー',
    aboutUs: '私たちについて',
    myLearning: 'マイラーニング',
    searchCourses: 'コースを検索...',
    login: 'ログイン',
    signUp: '登録',
    logout: 'ログアウト',
    profile: 'プロフィール',
    
    // Hero Section
    heroTitle: 'Shiksa でスキルアップ',
    heroTagline: '学ぶ。成長する。成功する。',
    heroDescription: '世界中の何千人もの学習者に参加し、専門家主導のコースで新しいスキルを習得しましょう',
    exploreCourses: 'コースを探す',
    joinFree: '無料で参加',
    
    // Featured Courses
    featuredCourses: '注目のコース',
    featuredCoursesDesc: '最も人気のあるコースを見つけて、今日から学習を始めましょう',
    viewAllCourses: 'すべてのコースを見る',
    
    // Categories
    browseByCategory: 'カテゴリー別に閲覧',
    browseCategoryDesc: '学習目標に最適なコースを見つけましょう',
    tech: 'テクノロジー',
    business: 'ビジネス',
    design: 'デザイン',
    marketing: 'マーケティング',
    personalDevelopment: '自己啓発',
    
    // Testimonials
    whatStudentsSay: '受講生の声',
    testimonialsDesc: 'キャリアを変えた何千人もの満足した学習者に参加しましょう',
    
    // CTA
    readyToLearn: '学習を始める準備はできましたか？',
    ctaDescription: '今すぐ Shiksa に参加して、専門家の講師が教える何千ものコースにアクセスしましょう',
    getStartedNow: '今すぐ始める',
    
    // Course Card
    enrollNow: '今すぐ登録',
    enrolled: '登録済み',
    viewCourse: 'コースを見る',
    continuelearning: '学習を続ける',
    
    // Footer
    aboutShiksa: 'Shiksa について',
    contact: 'お問い合わせ',
    privacyPolicy: 'プライバシーポリシー',
    termsConditions: '利用規約',
    allRightsReserved: '全著作権所有',
    
    // Auth
    emailAddress: 'メールアドレス',
    password: 'パスワード',
    confirmPassword: 'パスワードを確認',
    fullName: 'フルネーム',
    username: 'ユーザー名',
    forgotPassword: 'パスワードをお忘れですか？',
    createAccount: 'アカウントを作成',
    alreadyHaveAccount: 'すでにアカウントをお持ちですか？',
    dontHaveAccount: 'アカウントをお持ちでないですか？',
    
    // Course Details
    whatYouLearn: '学べること',
    courseCurriculum: 'コースカリキュラム',
    instructor: '講師',
    duration: '期間',
    difficulty: '難易度',
    startLearning: '学習を開始',
    
    // Difficulty Levels
    beginner: '初級',
    intermediate: '中級',
    advanced: '上級',
    
    // Messages
    loginRequired: 'コースに登録するにはログインしてください',
    enrollmentSuccess: 'コースに正常に登録されました！',
    enrollmentError: 'コースの登録に失敗しました',
    
    // Common
    loading: '読み込み中...',
    noCoursesFound: 'コースが見つかりません',
    searchResults: '検索結果',
    allCourses: 'すべてのコース',
  },
  
  ar: {
    // Header
    home: 'الرئيسية',
    courses: 'الدورات',
    categories: 'الفئات',
    aboutUs: 'من نحن',
    myLearning: 'تعلمي',
    searchCourses: 'البحث عن الدورات...',
    login: 'تسجيل الدخول',
    signUp: 'التسجيل',
    logout: 'تسجيل الخروج',
    profile: 'الملف الشخصي',
    
    // Hero Section
    heroTitle: 'طور مهاراتك مع Shiksa',
    heroTagline: 'تعلم. انمو. انجح.',
    heroDescription: 'انضم إلى آلاف المتعلمين حول العالم وأتقن مهارات جديدة مع دورات يقودها خبراء',
    exploreCourses: 'استكشف الدورات',
    joinFree: 'انضم مجانًا',
    
    // Featured Courses
    featuredCourses: 'الدورات المميزة',
    featuredCoursesDesc: 'اكتشف دوراتنا الأكثر شعبية وابدأ التعلم اليوم',
    viewAllCourses: 'عرض جميع الدورات',
    
    // Categories
    browseByCategory: 'تصفح حسب الفئة',
    browseCategoryDesc: 'ابحث عن الدورة المثالية لأهداف التعلم الخاصة بك',
    tech: 'التكنولوجيا',
    business: 'الأعمال',
    design: 'التصميم',
    marketing: 'التسويق',
    personalDevelopment: 'التطوير الشخصي',
    
    // Testimonials
    whatStudentsSay: 'ماذا يقول طلابنا',
    testimonialsDesc: 'انضم إلى آلاف المتعلمين الراضين الذين غيروا حياتهم المهنية',
    
    // CTA
    readyToLearn: 'هل أنت مستعد لبدء التعلم؟',
    ctaDescription: 'انضم إلى Shiksa اليوم واحصل على إمكانية الوصول إلى آلاف الدورات التي يدرسها مدربون خبراء',
    getStartedNow: 'ابدأ الآن',
    
    // Course Card
    enrollNow: 'سجل الآن',
    enrolled: 'مسجل',
    viewCourse: 'عرض الدورة',
    continuelearning: 'متابعة التعلم',
    
    // Footer
    aboutShiksa: 'حول Shiksa',
    contact: 'اتصل بنا',
    privacyPolicy: 'سياسة الخصوصية',
    termsConditions: 'الشروط والأحكام',
    allRightsReserved: 'جميع الحقوق محفوظة',
    
    // Auth
    emailAddress: 'عنوان البريد الإلكتروني',
    password: 'كلمة المرور',
    confirmPassword: 'تأكيد كلمة المرور',
    fullName: 'الاسم الكامل',
    username: 'اسم المستخدم',
    forgotPassword: 'هل نسيت كلمة المرور؟',
    createAccount: 'إنشاء حساب',
    alreadyHaveAccount: 'هل لديك حساب بالفعل؟',
    dontHaveAccount: 'ليس لديك حساب؟',
    
    // Course Details
    whatYouLearn: 'ما ستتعلمه',
    courseCurriculum: 'منهج الدورة',
    instructor: 'المدرب',
    duration: 'المدة',
    difficulty: 'الصعوبة',
    startLearning: 'ابدأ التعلم',
    
    // Difficulty Levels
    beginner: 'مبتدئ',
    intermediate: 'متوسط',
    advanced: 'متقدم',
    
    // Messages
    loginRequired: 'يرجى تسجيل الدخول للتسجيل في الدورات',
    enrollmentSuccess: 'تم التسجيل في الدورة بنجاح!',
    enrollmentError: 'فشل التسجيل في الدورة',
    
    // Common
    loading: 'جاري التحميل...',
    noCoursesFound: 'لم يتم العثور على دورات',
    searchResults: 'نتائج البحث عن',
    allCourses: 'جميع الدورات',
  },
};

export const languageNames: Record<Language, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  zh: '中文',
  ja: '日本語',
  ar: 'العربية',
};
