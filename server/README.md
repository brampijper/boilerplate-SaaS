# Backend Server

Node.js/Express backend with ES modules and organized MVC architecture for scalable SaaS applications.

## Quick Start

### Prerequisites
- Node.js 20.19+ or 22.12+

### Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev  # Uses nodemon with hot reload
   ```
   Server runs on `http://localhost:3000`

## Tech Stack

- **Runtime**: Node.js with ES modules (`"type": "module"`)
- **Framework**: Express 5
- **Development**: Nodemon for auto-restart

## Project Structure

```
server/
├── config/      # Configuration files
├── controllers/ # Request handlers and route logic
├── middlewares/ # Custom middleware (auth, validation)
├── models/      # Data models and schemas
├── routes/      # API route definitions
├── services/    # Business logic layer
├── utils/       # Helper functions
└── index.js     # Main application entry point
```


- **ES Modules**: Modern JavaScript with `import`/`export`
- **Service Layer**: Business logic isolated from HTTP handling
- **MVC Pattern**: Clear separation of concerns
- **Middleware-First**: Reusable request processing

## Available Scripts
## Available Scripts

- `npm run dev` - Development with nodemon (auto-restart)
- `npm start` - Production server start
- `npm run clean` - Clean build artifacts

## Architecture Principles
### **Service Layer Pattern**
- Business logic isolated in `services/` directory
- Controllers remain thin, delegating to services
- Promotes testability and code reuse

### **Middleware-First Approach**
- Authentication, validation, and logging as reusable middleware
- Easy to compose and maintain request pipeline

### **Model-View-Controller (MVC)**
- **Models**: Data structure and database interaction
- **Controllers**: Handle HTTP requests/responses
- **Services**: Business logic and data processing

## Development Guidelines

### **Adding New Features**

1. **Define the model** in `models/` (data structure)
2. **Create service** in `services/` (business logic)
3. **Build controller** in `controllers/` (request handling)
4. **Set up routes** in `routes/` (API endpoints)
5. **Add middleware** if needed (validation, auth)

### **Environment Configuration**

- `.env.local` - Local development
- `.env.production` - Production settings
- `.env.example` - Template with required variables

## Available Scripts
