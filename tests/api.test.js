import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

describe("Tasks REST API (Express)", () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createApp();
    server = await new Promise((resolve) => {
      const s = app.listen(0, "127.0.0.1", () => resolve(s));
    });
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it("GET /health mengembalikan status ok", async () => {
    const res = await fetch(`${baseUrl}/health`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.deepEqual(body, { status: "ok" });
  });

  it("GET /api/tasks mengembalikan daftar task awal", async () => {
    const res = await fetch(`${baseUrl}/api/tasks`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.ok(Array.isArray(body.data));
    assert.equal(body.data.length, 1);
  });

  it("POST /api/tasks menambah task baru dan menolak title kosong", async () => {
    const badRes = await fetch(`${baseUrl}/api/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "" }),
    });
    assert.equal(badRes.status, 400);

    const okRes = await fetch(`${baseUrl}/api/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Setup GitHub Actions CI" }),
    });
    const body = await okRes.json();

    assert.equal(okRes.status, 201);
    assert.equal(body.data.title, "Setup GitHub Actions CI");
    assert.equal(body.data.completed, false);
  });

  it("DELETE /api/tasks/:id menghapus task dan mengembalikan 404 jika tidak ada", async () => {
    const delRes = await fetch(`${baseUrl}/api/tasks/1`, { method: "DELETE" });
    assert.equal(delRes.status, 200);

    const notFoundRes = await fetch(`${baseUrl}/api/tasks/999`, { method: "DELETE" });
    assert.equal(notFoundRes.status, 404);
  });
});
