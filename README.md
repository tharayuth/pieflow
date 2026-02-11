# PieFlow

A full-stack application with React frontend and backend services.

## Project Structure

```
pieflow/
├── frontend/          # React + Vite frontend application
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
├── backend/           # Backend services (to be implemented)
├── docker-compose.yml # Docker orchestration
└── README.md
```

## Getting Started

### Using Docker Compose (Recommended)

1. **Start all services:**

   ```bash
   docker-compose up -d
   ```

2. **View logs:**

   ```bash
   # Frontend logs
   docker-compose logs -f frontend

   # All services
   docker-compose logs -f
   ```

3. **Stop services:**

   ```bash
   docker-compose down
   ```

4. **Rebuild and restart:**
   ```bash
   docker-compose up -d --build
   ```

### Local Development

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

#### Backend

```bash
cd backend
# Commands to be added
```

## Access

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000 (when implemented)

## Useful Commands

```bash
# View container status
docker-compose ps

# View specific container logs
docker logs pieflow-frontend

# Access container shell
docker exec -it pieflow-frontend sh

# Stop specific service
docker-compose stop frontend

# Remove all containers and volumes
docker-compose down -v
```

## Technologies

### Frontend

- React 18
- Vite
- React Flow
- Ant Design
- Fluent UI
- Redux Toolkit
- Feathers.js Client

### Backend

- To be implemented

## Development Notes

See [note.txt](frontend/note.txt) for additional development notes.
