import express from "express";

export function createApp() {
  const app = express();
  app.use(express.json());

  const tasks = [
    { id: 1, title: "Belajar Git Flow & Pull Request", completed: true },
  ];
  let nextId = 2;

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/tasks", (_req, res) => {
    res.json({ data: tasks });
  });

  app.post("/api/tasks", (req, res) => {
    const { title } = req.body ?? {};
    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "Field 'title' wajib diisi" });
    }

    const newTask = {
      id: nextId++,
      title: title.trim(),
      completed: false,
    };
    tasks.push(newTask);
    return res.status(201).json({ data: newTask });
  });

  app.delete("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Task tidak ditemukan" });
    }

    const [deleted] = tasks.splice(index, 1);
    return res.json({ message: "Task dihapus", data: deleted });
  });

  app.use((_req, res) => {
    res.status(404).json({ error: "Endpoint tidak ditemukan" });
  });

  return app;
}
