#  CodeTales - Modern Blogging Platform

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge&logo=vercel)](https://code-tales-six.vercel.app/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)

> 🚀 A modern, AI-powered blogging platform built with React, Node.js, and Express. Create, manage, and share your stories with an intuitive admin panel and seamless user experience.

## ✨ Features

###  Core Features

-  **Dynamic Blog Creation** - Rich text editor with Quill.js
-  **AI Content Generation** - Powered by Google Gemini AI
-  **Modern UI/UX** - Beautiful, responsive design with Tailwind CSS
-  **Mobile-First** - Fully responsive across all devices
-  **Smart Search** - Real-time blog search functionality
-  **Category Management** - Organize blogs by categories
-  **Comment System** - User engagement with moderation

###  Admin Panel

-  **Secure Authentication** - JWT-based admin login
-  **Dashboard Analytics** - Blog statistics and insights
-  **Content Management** - Create, publish and delete posts
-  **Blog List Management** - Find posts by title or filter by draft and publication status
-  **Comment Moderation** - Approve or delete comments
-  **Image Upload** - ImageKit integration for optimized images

###  User Experience

- **Discover posts** by topic, search term and estimated reading time. The address bar keeps your filters when you return from a story.
- **Save for later** using the bookmark button on a card or article. Only post IDs are kept in this browser. Clearing site storage removes the list.
- **Read comfortably** with a progress bar, an estimated reading time and a suggestion for the next article.
- **Share** using Copy link. If clipboard access is unavailable, select the displayed URL.
- **Join the discussion** by submitting a comment for approval.

## 🛠️ Tech Stack

### Frontend

-  **React** - Modern UI library
-  **Tailwind CSS** - Utility-first CSS framework
-  **React Router** - Client-side routing
-  **Quill.js** - Rich text editor
-  **React Hot Toast** - Beautiful notifications

### Backend

-  **Node.js** - JavaScript runtime
-  **Express.js** - Web application framework
-  **MongoDB** - NoSQL database with Mongoose ODM
-  **JWT** - JSON Web Tokens for authentication
-  **CORS** - Cross-origin resource sharing
-  **Multer** - File upload handling

### AI & Services

-  **Google Gemini AI** - Content generation
-  **ImageKit** - Image optimization and CDN
-  **Vercel** - Deployment platform

## 🚀 Getting Started

### Prerequisites

-  Node.js 22.12+
-  MongoDB database
-  Environment variables setup

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/kratin01/CodeTales
   ```

2. **Setup Backend**

   ```bash
   cd server
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd client
   npm install
   ```

### Environment Variables

Create `.env` files in both `server` and `client` directories:

**Server (.env)**

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
GEMINI_API_KEY=your_gemini_api_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

**Client (.env)**

```env
VITE_BASE_URL=http://localhost:3000
```

### Running the Application

1. **Start the backend server**

   ```bash
   cd server
   npm start
   ```

2. **Start the frontend development server**

   ```bash
   cd client
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

### Frontend checks

Run these commands from the client directory after installing packages.

```bash
node --test
npm run lint
npm run build
```

## 📁 Project Structure

```
CodeTales/
├── 📂 client/                 # Frontend React application
│   ├── 📂 public/            # Static assets
│   ├── 📂 src/
│   │   ├── 📂 components/    # Reusable components
│   │   ├── 📂 pages/         # Page components
│   │   ├── 📂 context/       # React context
│   │   ├── 📂 assets/        # Images and static files
│   │   └── 📄 main.jsx       # App entry point
│   └── 📄 package.json
├── 📂 server/                # Backend Node.js application
│   ├── 📂 configs/           # Database and service configs
│   ├── 📂 controllers/       # Route controllers
│   ├── 📂 middleware/        # Custom middleware
│   ├── 📂 models/            # MongoDB models
│   ├── 📂 routes/            # API routes
│   └── 📄 server.js          # Server entry point
└── 📄 README.md
```

## 🎯 API Endpoints

###  Blog Routes

- `GET /api/blog/all` - Get all published blogs
- `GET /api/blog/:blogId` - Get single blog
- `POST /api/blog/add` - Add new blog (Admin)
- `POST /api/blog/delete` - Delete blog (Admin)
- `POST /api/blog/toggle-publish` - Toggle publish status (Admin)
- `POST /api/blog/add-comment` - Add comment to blog
- `POST /api/blog/comments` - Get blog comments
- `POST /api/blog/generate` - Generate AI content (Admin)

###  Admin Routes

- `POST /api/admin/login` - Admin login
- `GET /api/admin/blogs` - Get all blogs 
- `GET /api/admin/comments` - Get all comments 
- `GET /api/admin/dashboard` - Get dashboard data 
- `POST /api/admin/approve-comment` - Approve comment 
- `POST /api/admin/disapprove-comment` - Disapprove comment 
- `POST /api/admin/delete-comment` - Delete comment 

## 🎨 Features Showcase

###  AI-Powered Content Generation

CodeTales integrates with Google Gemini AI to help content creators:

- Generate blog content from titles
- Create engaging descriptions
- Enhance writing productivity

###  Image Optimization

- Automatic image compression
- WebP format conversion
- CDN delivery via ImageKit
- Responsive image loading

###  Comment System

- Real-time comment submission
- Admin moderation panel
- Approval workflow
- User engagement tracking

##  🔻Deployment

### Frontend (Vercel)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy with automatic CI/CD

### Backend (Vercel)

1. Add `vercel.json` configuration
2. Set environment variables
3. Deploy via Vercel CLI or GitHub integration


## 📧 Contact

**Abir Shahadat Purab**

- 📧 Email: [kratinaggarwal8750@gmail.com](mailto:kratinaggarwal8750@gmail.com)
- 💼 LinkedIn: [linkedin.com/in/kratin-aggarwal-691157257](https://www.linkedin.com/in/kratin-aggarwal-691157257/)
- 🌐 Live Demo: [https://code-tales-six.vercel.app/](https://code-tales-six.vercel.app/)

## 🙏 Acknowledgments

-  Design inspiration from modern blogging platforms
-  Google Gemini AI for content generation capabilities
-  ImageKit for image optimization services
-  Open source community for amazing libraries and tools

---

<div align="center">

**⭐ Star this repo if you found it helpful!**

Made with ❤️ by [Kratin Aggarwal](https://www.linkedin.com/in/kratin-aggarwal-691157257/)

</div>
