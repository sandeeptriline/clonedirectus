// Mock data for Directus Admin Panel Clone

export const projectInfo = {
  name: "Directus Sandbox",
  description: "Demo Instance of Directus..."
};

export const currentUser = {
  id: "1",
  email: "admin@example.com",
  firstName: "Admin",
  lastName: "User",
  avatar: null,
  role: "Administrator"
};

export const sidebarNavItems = [
  { id: "content", icon: "Folder", label: "Content", path: "/content" },
  { id: "files", icon: "Image", label: "File Library", path: "/files" },
  { id: "explore", icon: "Search", label: "Explore", path: "/explore" },
  { id: "insights", icon: "BarChart2", label: "Insights", path: "/insights" },
  { id: "documentation", icon: "FileText", label: "Documentation", path: "/documentation" },
  { id: "users", icon: "Users", label: "User Directory", path: "/users" },
  { id: "extensions", icon: "Puzzle", label: "Extensions", path: "/extensions" },
  { id: "settings", icon: "Settings", label: "Settings", path: "/settings" }
];

export const bottomNavItems = [
  { id: "notifications", icon: "Bell", label: "Notifications", path: "/notifications" },
  { id: "profile", icon: "User", label: "Profile", path: "/profile" }
];

// Content Collections
export const collections = [
  { id: "places", name: "Places", icon: "MapPin", color: "#F59E0B", itemCount: 1 },
  { id: "pages", name: "Pages", icon: "File", color: "#6644FF", itemCount: 0 },
  { id: "form_submissions", name: "Form Submissions", icon: "ClipboardList", color: "#6644FF", itemCount: 5, hasChildren: true },
  { id: "custom_stuff", name: "Custom Stuff", icon: "Folder", color: "#6644FF", itemCount: 0, hasChildren: true },
  { id: "navigation", name: "Navigation", icon: "Menu", color: "#6644FF", itemCount: 2 },
  { id: "globals", name: "Globals", icon: "Globe", color: "#EC4899", itemCount: 0 },
  { id: "redirects", name: "Redirects", icon: "CornerUpRight", color: "#6644FF", itemCount: 0 },
  { id: "ai_prompts", name: "AI Prompts", icon: "Sparkles", color: "#6644FF", itemCount: 0 },
  { id: "equipe", name: "Equipe", icon: "Users", color: "#6644FF", itemCount: 0 },
  { id: "projects", name: "Projects", icon: "Briefcase", color: "#6644FF", itemCount: 0 },
  { id: "unit", name: "Unit", icon: "Box", color: "#6644FF", itemCount: 0 },
  { id: "events", name: "Events", icon: "Calendar", color: "#6644FF", itemCount: 0 },
  { id: "symbol", name: "Symbol", icon: "Hash", color: "#6644FF", itemCount: 0 },
  { id: "flussometro", name: "Flussometro", icon: "Activity", color: "#10B981", itemCount: 0 },
  { id: "pressostati", name: "Pressostati", icon: "Gauge", color: "#F97316", itemCount: 0 },
  { id: "componenet", name: "Componenet", icon: "Layers", color: "#6644FF", itemCount: 0 },
  { id: "gwtest", name: "Gwtest", icon: "TestTube", color: "#8B5CF6", itemCount: 0 },
  { id: "languages", name: "Languages", icon: "Globe2", color: "#3B82F6", itemCount: 0 }
];

// Places collection items
export const placesItems = [
  { id: "1", placeIcon: ["icon1", "icon2"], status: "active" }
];

// File Library
export const fileFolders = [
  { id: "public", name: "1. Public", icon: "Folder" },
  { id: "private", name: "2. Private", icon: "Folder" },
  { id: "uploads", name: "3. Uploads", icon: "Folder" },
  { id: "system", name: "4. System", icon: "Folder" }
];

export const fileNavItems = [
  { id: "all_files", name: "All Files", icon: "File" },
  { id: "my_files", name: "My Files", icon: "File" },
  { id: "recent_files", name: "Recent Files", icon: "Clock" }
];

export const files = [
  {
    id: "1",
    filename: "hero-image.jpg",
    type: "image/jpeg",
    size: "2.4 MB",
    uploaded_on: "2024-01-10T08:00:00Z",
    folder: "public"
  },
  {
    id: "2",
    filename: "logo.svg",
    type: "image/svg+xml",
    size: "12 KB",
    uploaded_on: "2024-01-05T10:30:00Z",
    folder: "brand"
  }
];

// Users
export const userRoles = [
  { id: "all", name: "All Users", icon: "Users", color: "#6644FF" },
  { id: "administrator", name: "Administrator", icon: "Shield", color: "#6644FF" },
  { id: "content_admin", name: "Content Admin", icon: "Shield", color: "#10B981" },
  { id: "content_manager", name: "Content Manager", icon: "Shield", color: "#F59E0B" },
  { id: "editor", name: "Editor", icon: "Shield", color: "#3B82F6" },
  { id: "writer", name: "Writer", icon: "Shield", color: "#EC4899" }
];

export const usersList = [
  {
    id: "1",
    email: "admin@example.com",
    first_name: "Admin",
    last_name: "User",
    role: "Administrator",
    status: "active",
    avatar: null
  },
  {
    id: "2",
    email: "cms@example.com",
    first_name: "Frontend",
    last_name: "Bot",
    role: "Content Manager",
    status: "active",
    avatar: "frontend-bot"
  },
  {
    id: "3",
    email: "cms@example.com",
    first_name: "Webmaster",
    last_name: "--",
    role: "Content Admin",
    status: "active",
    avatar: "webmaster"
  },
  {
    id: "4",
    email: "writer@example.com",
    first_name: "Content",
    last_name: "Writer",
    role: "Writer",
    status: "active",
    avatar: "html-icon"
  },
  {
    id: "5",
    email: "content@example.com",
    first_name: "Content",
    last_name: "Manager",
    role: "Content Manager",
    status: "active",
    avatar: "cat"
  }
];

// Insights
export const insightsDashboards = [
  { id: "1", name: "Form Submissions", note: "Quick dashboard to tracking performance ...", icon: "BarChart" },
  { id: "2", name: "MyFlow", note: "--", icon: "Layout" }
];

export const insightsNavItems = [
  { id: "form_submissions", name: "Form Submissions", icon: "BarChart" },
  { id: "myflow", name: "MyFlow", icon: "Layout" }
];

// Settings
export const settingsNavItems = [
  { id: "data_model", name: "Data Model", icon: "Database", section: "settings" },
  { id: "flows", name: "Flows", icon: "GitBranch", section: "settings" },
  { id: "user_roles", name: "User Roles", icon: "Shield", section: "settings" },
  { id: "access_policies", name: "Access Policies", icon: "Lock", section: "settings" },
  { id: "divider1", divider: true },
  { id: "settings_main", name: "Settings", icon: "Settings", section: "configuration" },
  { id: "appearance", name: "Appearance", icon: "Palette", section: "configuration" },
  { id: "bookmarks", name: "Bookmarks", icon: "Bookmark", section: "configuration" },
  { id: "translations", name: "Translations", icon: "Languages", section: "configuration" },
  { id: "ai", name: "AI", icon: "Sparkles", section: "configuration" },
  { id: "divider2", divider: true },
  { id: "marketplace", name: "Marketplace", icon: "Store", section: "extensions" },
  { id: "extensions", name: "Extensions", icon: "Puzzle", section: "extensions" },
  { id: "divider3", divider: true },
  { id: "system_logs", name: "System Logs", icon: "FileCode", section: "system" },
  { id: "report_bug", name: "Report Bug", icon: "Bug", section: "system" },
  { id: "request_feature", name: "Request Feature", icon: "Lightbulb", section: "system" },
  { id: "divider4", divider: true },
  { id: "version", name: "Directus 11.14.0", icon: "Info", section: "info" }
];

// Data Model items
export const dataModelItems = [
  { id: "places", name: "Places", icon: "MapPin", color: "#F59E0B", type: "collection" },
  { id: "block_hero", name: "block_hero", icon: "Link", color: "#6644FF", type: "alias" },
  { id: "pages", name: "pages", icon: "Folder", color: "#6644FF", type: "collection" },
  { id: "block_form", name: "block_form", icon: "Link", color: "#6644FF", type: "alias" },
  { id: "block_richtext", name: "block_richtext", icon: "Link", color: "#6644FF", type: "alias" },
  { id: "form_submissions", name: "form_submissions", icon: "Folder", color: "#6644FF", type: "collection" },
  { id: "form_submission_values", name: "form_submission_values", icon: "List", color: "#6644FF", type: "table", indent: true },
  { id: "block_posts", name: "block_posts", icon: "Link", color: "#6644FF", type: "alias" },
  { id: "custom_stuff", name: "Custom_Stuff", icon: "Folder", color: "#6644FF", type: "collection" },
  { id: "navigation", name: "navigation", icon: "Menu", color: "#6644FF", type: "singleton" },
  { id: "navigation_items", name: "navigation_items", icon: "Link", color: "#6644FF", type: "alias", indent: true },
  { id: "globals", name: "globals", icon: "Globe", color: "#EC4899", type: "singleton" },
  { id: "block_gallery", name: "block_gallery", icon: "Link", color: "#6644FF", type: "alias" }
];

export const quickLinks = [
  {
    id: "1",
    title: "Book a guided demo with our team",
    emoji: "💬",
    url: "#"
  },
  {
    id: "2",
    title: "Start building on our cloud",
    emoji: "☁️",
    url: "#"
  },
  {
    id: "3",
    title: "Self-host on your own",
    emoji: "🤝",
    url: "#"
  }
];

export const welcomeContent = {
  title: "Hey there! 👋",
  subtitle: "This is a live demo instance of our Directus Data Studio.",
  description: "Look around, click through the different modules, and get a feel for what it's like to use Directus to manage your content and more. For a simple, on-screen guided tour, just click our little bunny friend in the bottom right hand of your screen.",
  whatCanYouDo: [
    "Perform CRUD operations on your data",
    "Build dashboards and insights",
    "Manage users and permissions",
    "Create automations and workflows",
    "Extend functionality with custom modules"
  ]
};

export const loginCredentials = {
  email: "admin@example.com",
  password: "password"
};
