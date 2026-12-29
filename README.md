# SyncHouse

A distribution center simulator that makes operating system concurrency visible. Real Java threads compete for shared resources (packing stations, forklifts, loading areas, a single barcode scanner), and you watch scheduling, blocking and deadlock happen live.

Built for the Operating Systems 2 course at the University of San Carlos of Guatemala.

**Live demo:** https://synchouse.netlify.app (the backend runs on a free tier, so the first load can take a while)

![Overview](docs/img/01-vista-general.png)

## Concepts it demonstrates

| Concept | How it appears |
|---|---|
| Counting semaphores | Each resource pool is a fair `Semaphore` |
| Deadlock | Two orders can request the scanner and loading areas in opposite order |
| Deadlock detection | Matrix algorithm for resources with several instances |
| Recovery and prevention | Manual rollback, or a global resource ordering switch |
| Scheduling | Strict priority, priority with aging, and fewest items first, compared side by side |
| Producer-consumer | Reception and Inventory share a bounded buffer |
| Paging | The warehouse stores lots in non-contiguous slots |

![Deadlock detected](docs/img/09-deadlock-detectado.png)

![A lot split across the warehouse](docs/img/07-bodega-lote-partido.png)

## Stack

- **Backend:** Java 21, Spring Boot, REST and WebSockets
- **Frontend:** React 19, TypeScript, Redux Toolkit, Vite, CSS Modules

The server sends the full state over a WebSocket every 250 ms. All state is kept in memory.

## Run it locally

```bash
# Backend, on http://localhost:8080
cd backend && ./mvnw spring-boot:run

# Frontend, on http://localhost:5173
cd frontend && npm install && npm run dev
```

## Try a deadlock

1. Click **Provoke a deadlock**.
2. Read the wait cycle and pick the order that continues.
3. Turn on **Prevent by global resource ordering** and provoke it again: the orders no longer block each other.
