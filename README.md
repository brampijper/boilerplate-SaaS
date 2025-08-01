# boilerplate-SaaS

A Vue 3 + Node.js/Express full-stack SaaS boilerplate with modern ES modules and decoupled architecture.

## Quick Start

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation & Development

1. **Install all dependencies:**
   ```bash
   git clone <repository-url>
   cd boilerplate-SaaS
   npm run install:all
   ```

2. **Start both client and server:**
   ```bash
   npm run dev  # Starts both frontend and backend
   ```
   - Server: `http://localhost:3000`
   - Client: `http://localhost:5173`

3. **Or run individually:**
   ```bash
   npm run server:dev  # Backend only
   npm run client:dev  # Frontend only
   ```

## Project Structure

```
client/          # Vue 3 frontend with Vite
├── src/         # Vue components and logic
└── public/      # Static assets

server/          # Node.js/Express backend (ES modules)
├── config/      # Configuration files
├── controllers/ # Request handlers
├── middlewares/ # Custom middleware
├── models/      # Data models
├── routes/      # API route definitions
├── services/    # Business logic layer
├── utils/       # Helper functions
└── index.js     # Main server entry point
```

## Tech Stack

- **Frontend**: Vue 3 + Vite (ES modules)
- **Backend**: Node.js + Express 5 (ES modules)
- **Architecture**: Decoupled client/server with service layer pattern

## Development Commands

### Root (Coordinated)
- `npm run dev` - Start both client and server
- `npm run install:all` - Install all dependencies

### Individual Services
- `npm run server:dev` - Backend with nodemon
- `npm run client:dev` - Frontend with Vite