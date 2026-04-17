# Infokes Test

Simple folder explorer app for Infokes test submission.

### Backend Setup

```bash
cd backend
bun install
```

Create database and configure the connection in `backend/src/db/mysql.ts`.

Start the backend server:

```bash
bun run index.ts
```

The backend server will run on `http://localhost:3000`

### Frontend Setup

```bash
cd frontend
bun install
```

Start the development server:

```bash
npm run dev
# or
bun run dev
```

The frontend will be available at `http://localhost:5173`
