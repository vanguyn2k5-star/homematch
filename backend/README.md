# HomeMatch Backend

This is the Node.js/Express backend for the HomeMatch project, connecting to Microsoft SQL Server.

## Features
- **Express Framework**: Fast, unopinionated, minimalist web framework for Node.js.
- **SQL Server Connection**: Integrated with `mssql` for database connection pooling and queries.
- **Environment Configurations**: Managed via `dotenv` and loaded centrally in `src/config/env.js`.
- **Global Error Handling**: Standardized error responses.
- **Clean Architecture**: Modular structure mapping closely to the suggested requirements.

## Directory Structure
- `src/` - Application source code.
  - `config/` - Configuration for environment, database, CORS, etc.
  - `controllers/` - Request handlers.
  - `middlewares/` - Express middlewares (e.g., error handler, auth).
  - `routes/` - API route definitions.
  - `services/` - Business logic (to be added as modules grow).
  - `models/` - Data models/repositories (to be added as schema defined).
- `package.json` - Dependencies and scripts.

## Setup Instructions

1. Clone or navigate to this folder.
2. Ensure you have Node.js installed.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env` and fill in your database credentials:
   ```bash
   cp .env.example .env
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## Next Steps
- Expand `routes`, `controllers`, and `services` based on the modules required (Auth, Users, Properties, Lands, etc.).
- Add authentication middleware.
- Configure and connect the exact SQL database for HomeMatch.
