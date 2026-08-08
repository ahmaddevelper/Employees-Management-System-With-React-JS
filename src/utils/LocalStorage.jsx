const employees = [
  {
    id: 1,
    firstName: "Ahmad",
    email: "employee1@example.com",
    password: "123",

    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
  {
    taskNumber: 1,
    active: true,
    newTask: true,
    completed: false,
    failed: false,
    taskTitle: "Build Login Page",
    taskDescription: "Create a responsive login page using React.",
    taskDate: "2026-08-03",
    category: "Frontend",
  },
  {
    taskNumber: 2,
    active: true,
    newTask: false,
    completed: false,
    failed: false,
    taskTitle: "Fix Navbar Bug",
    taskDescription: "Resolve navbar alignment issue on mobile devices.",
    taskDate: "2026-08-04",
    category: "Bug Fix",
  },
  {
    taskNumber: 3,
    active: false,
    newTask: false,
    completed: true,
    failed: false,
    taskTitle: "Setup Git Repository",
    taskDescription: "Initialize Git and push the project to GitHub.",
    taskDate: "2026-07-28",
    category: "Git",
  },
  {
    taskNumber: 4,
    active: false,
    newTask: false,
    completed: false,
    failed: true,
    taskTitle: "Deploy Website",
    taskDescription: "Deploy the application on Vercel.",
    taskDate: "2026-07-25",
    category: "Deployment",
  },
]
  },

  {
    id: 2,
    firstName: "Ali",
    email: "employee2@example.com",
    password: "123",

    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1,
    },

    tasks: [
  {
    taskNumber: 1,
    active: true,
    newTask: true,
    completed: false,
    failed: false,
    taskTitle: "Design Dashboard",
    taskDescription: "Create an admin dashboard UI using Tailwind CSS.",
    taskDate: "2026-08-05",
    category: "UI Design",
  },
  {
    taskNumber: 2,
    active: true,
    newTask: false,
    completed: false,
    failed: false,
    taskTitle: "Add Dark Mode",
    taskDescription: "Implement dark and light theme switching.",
    taskDate: "2026-08-02",
    category: "Frontend",
  },
  {
    taskNumber: 3,
    active: false,
    newTask: false,
    completed: true,
    failed: false,
    taskTitle: "Optimize Images",
    taskDescription: "Compress images to improve page speed.",
    taskDate: "2026-07-29",
    category: "Performance",
  },
  {
    taskNumber: 4,
    active: false,
    newTask: false,
    completed: false,
    failed: true,
    taskTitle: "Fix API Error",
    taskDescription: "Resolve 500 server error while fetching data.",
    taskDate: "2026-07-26",
    category: "Backend",
  },
]
  },

  {
    id: 3,
    firstName: "Bilal",
    email: "employee3@example.com",
    password: "123",

    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 3,
      failed: 1,
    },

    tasks: [
  {
    taskNumber: 1,
    active: true,
    newTask: true,
    completed: false,
    failed: false,
    taskTitle: "Create Profile Page",
    taskDescription: "Build a user profile page with editable fields.",
    taskDate: "2026-08-04",
    category: "Frontend",
  },
  {
    taskNumber: 2,
    active: true,
    newTask: false,
    completed: false,
    failed: false,
    taskTitle: "Connect Database",
    taskDescription: "Connect MongoDB with the Node.js server.",
    taskDate: "2026-08-01",
    category: "Database",
  },
  {
    taskNumber: 3,
    active: false,
    newTask: false,
    completed: true,
    failed: false,
    taskTitle: "Create REST API",
    taskDescription: "Develop CRUD APIs for employee management.",
    taskDate: "2026-07-27",
    category: "Backend",
  },
  {
    taskNumber: 4,
    active: false,
    newTask: false,
    completed: false,
    failed: true,
    taskTitle: "Authentication Setup",
    taskDescription: "Implement JWT authentication for users.",
    taskDate: "2026-07-24",
    category: "Security",
  },
]
  },

  {
    id: 4,
    firstName: "Usman",
    email: "employee4@example.com",
    password: "123",

    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1,
    },

    tasks: [
  {
    taskNumber: 1,
    active: true,
    newTask: true,
    completed: false,
    failed: false,
    taskTitle: "Build Contact Form",
    taskDescription: "Create a contact form with validation.",
    taskDate: "2026-08-05",
    category: "Forms",
  },
  {
    taskNumber: 2,
    active: true,
    newTask: false,
    completed: false,
    failed: false,
    taskTitle: "Email Integration",
    taskDescription: "Integrate EmailJS for contact form submissions.",
    taskDate: "2026-08-03",
    category: "Integration",
  },
  {
    taskNumber: 3,
    active: false,
    newTask: false,
    completed: true,
    failed: false,
    taskTitle: "Landing Page",
    taskDescription: "Complete the responsive landing page.",
    taskDate: "2026-07-30",
    category: "Frontend",
  },
  {
    taskNumber: 4,
    active: false,
    newTask: false,
    completed: false,
    failed: true,
    taskTitle: "Payment Gateway",
    taskDescription: "Integrate Stripe payment gateway.",
    taskDate: "2026-07-23",
    category: "Payment",
  },
]
  },

  {
    id: 5,
    firstName: "Hamza",
    email: "employee5@example.com",
    password: "123",

    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 3,
      failed: 1,
    },

   tasks: [
  {
    taskNumber: 1,
    active: true,
    newTask: true,
    completed: false,
    failed: false,
    taskTitle: "Build Chat Module",
    taskDescription: "Develop a real-time chat interface.",
    taskDate: "2026-08-05",
    category: "Realtime",
  },
  {
    taskNumber: 2,
    active: true,
    newTask: false,
    completed: false,
    failed: false,
    taskTitle: "Socket.io Setup",
    taskDescription: "Configure Socket.io for instant messaging.",
    taskDate: "2026-08-02",
    category: "Backend",
  },
  {
    taskNumber: 3,
    active: false,
    newTask: false,
    completed: true,
    failed: false,
    taskTitle: "Notification System",
    taskDescription: "Implement browser notifications.",
    taskDate: "2026-07-31",
    category: "Feature",
  },
  {
    taskNumber: 4,
    active: false,
    newTask: false,
    completed: false,
    failed: true,
    taskTitle: "Video Calling",
    taskDescription: "Add WebRTC-based video calling feature.",
    taskDate: "2026-07-22",
    category: "Communication",
  },
]
  },
];

const admin = [
    {
        id: 1,
        email: "admin.me@gmail.com",
        password: "123"
    }
];


export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))

}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    
    const admin = JSON.parse(localStorage.getItem('admin'))
    return { employees, admin }

}
