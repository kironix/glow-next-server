# Glow Next Server

Glow Next Server is a modern backend API server built with **Express.js** and **TypeScript**. It features a robust module-based architecture with **MongoDB** integration, **JWT authentication**, and **Zod validation**. This repository provides a scalable foundation for building RESTful APIs with comprehensive error handling and security features.

## Features

- **Express.js**: Fast, unopinionated web framework for Node.js
- **TypeScript**: Type-safe development with enhanced developer experience
- **MongoDB (Mongoose)**: Flexible NoSQL database with powerful querying capabilities
- **JWT Authentication**: Secure token-based authentication system
- **Zod Validation**: Runtime type validation for request/response data
- **Argon2**: Secure password hashing for user authentication
- **Module-Based Architecture**: Organized code structure with controllers, services, routes, and models
- **Error Handling**: Comprehensive error handling with custom error types
- **Code Generation**: Automated module generation script for rapid development
- **Prettier**: Consistent code formatting across the project

## Installation

Follow these steps to set up the project locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kironix/glow-next-server.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd glow-next-server
   ```

3. **Install dependencies:**
   ```bash
   bun install
   ```

4. **Set up environment variables:**
   Create a `.env` file in the root directory and configure the necessary environment variables (database URL, JWT secret, etc.)

5. **Start the development server:**
   ```bash
   bun dev
   ```

6. **View the application:**
   The server will start on the configured port (default: check your environment configuration). API endpoints will be available at the base URL.

## Scripts

- `bun dev` - Start development server with hot reload
- `bun build` - Build the project for production
- `bun start` - Start the production server
- `bun gen:mod <module-name>` - Generate a new module with all necessary files
- `bun lint` - Run ESLint to check code quality
- `bun format` - Format code using Prettier

## Project Structure

```
src/
├── app/
│   ├── modules/          # Feature modules (user, blog, etc.)
│   └── routes/           # Route definitions
├── config/               # Configuration files
├── errors/               # Custom error handlers
├── middlewares/         # Express middlewares
└── utils/               # Utility functions
```

## License

ISC

## Author

Toufiq Hasan Kiron
