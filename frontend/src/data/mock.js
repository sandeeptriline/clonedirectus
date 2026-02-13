// Mock data for Directus Admin Panel Clone

export const projectInfo = {
  name: "Directus Sandbox",
  description: "Demo Instance of Directus CMS"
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
  { id: "files", icon: "File", label: "Files", path: "/files" },
  { id: "explore", icon: "Search", label: "Explore", path: "/explore" },
  { id: "insights", icon: "BarChart2", label: "Insights", path: "/insights" },
  { id: "users", icon: "Users", label: "Users", path: "/users" },
  { id: "extensions", icon: "Puzzle", label: "Extensions", path: "/extensions" },
  { id: "settings", icon: "Settings", label: "Settings", path: "/settings" }
];

export const bottomNavItems = [
  { id: "notifications", icon: "Bell", label: "Notifications", path: "/notifications" },
  { id: "profile", icon: "User", label: "Profile", path: "/profile" }
];

export const contentNavItems = [
  { id: "welcome", icon: "Rabbit", label: "Welcome to Directus!", path: "/content/welcome", active: true }
];

export const collections = [
  {
    id: "articles",
    name: "Articles",
    icon: "FileText",
    itemCount: 12,
    fields: ["title", "content", "author", "status", "date_created"]
  },
  {
    id: "categories",
    name: "Categories",
    icon: "Tag",
    itemCount: 5,
    fields: ["name", "slug", "description"]
  },
  {
    id: "users",
    name: "Users",
    icon: "Users",
    itemCount: 8,
    fields: ["email", "first_name", "last_name", "role", "status"]
  },
  {
    id: "media",
    name: "Media",
    icon: "Image",
    itemCount: 45,
    fields: ["filename", "type", "size", "uploaded_on"]
  }
];

export const articles = [
  {
    id: "1",
    title: "Getting Started with Directus",
    content: "Learn how to set up and configure Directus...",
    author: "Admin User",
    status: "published",
    date_created: "2024-01-15T10:30:00Z"
  },
  {
    id: "2",
    title: "Building APIs with Directus",
    content: "Directus automatically generates REST and GraphQL APIs...",
    author: "Admin User",
    status: "published",
    date_created: "2024-01-20T14:15:00Z"
  },
  {
    id: "3",
    title: "Custom Extensions Guide",
    content: "Create custom modules, interfaces, and hooks...",
    author: "Admin User",
    status: "draft",
    date_created: "2024-02-01T09:00:00Z"
  },
  {
    id: "4",
    title: "Data Modeling Best Practices",
    content: "Tips for designing efficient data models...",
    author: "Admin User",
    status: "published",
    date_created: "2024-02-10T16:45:00Z"
  }
];

export const files = [
  {
    id: "1",
    filename: "hero-image.jpg",
    type: "image/jpeg",
    size: "2.4 MB",
    uploaded_on: "2024-01-10T08:00:00Z",
    folder: "images"
  },
  {
    id: "2",
    filename: "logo.svg",
    type: "image/svg+xml",
    size: "12 KB",
    uploaded_on: "2024-01-05T10:30:00Z",
    folder: "brand"
  },
  {
    id: "3",
    filename: "documentation.pdf",
    type: "application/pdf",
    size: "1.8 MB",
    uploaded_on: "2024-02-15T14:00:00Z",
    folder: "documents"
  }
];

export const usersList = [
  {
    id: "1",
    email: "admin@example.com",
    first_name: "Admin",
    last_name: "User",
    role: "Administrator",
    status: "active"
  },
  {
    id: "2",
    email: "editor@example.com",
    first_name: "John",
    last_name: "Editor",
    role: "Editor",
    status: "active"
  },
  {
    id: "3",
    email: "viewer@example.com",
    first_name: "Jane",
    last_name: "Viewer",
    role: "Viewer",
    status: "active"
  }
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
