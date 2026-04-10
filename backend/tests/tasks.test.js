const request = require("supertest");
const app = require("../src/index");
const fs = require("fs").promises;
const path = require("path");

const DATA_PATH = path.join(__dirname, "../data/tasks.json");

describe("Tasks API", () => {
  let testTaskId;

  // Cleanup before and after tests
  async function cleanup() {
    try {
      await fs.writeFile(DATA_PATH, JSON.stringify([], null, 2));
    } catch (e) {}
  }

  beforeAll(async () => {
    await cleanup();
  });

  afterAll(async () => {
    await cleanup();
  });

  it("should create a new task", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "Test Task" });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toEqual("Test Task");
    expect(res.body.completed).toEqual(false);
    testTaskId = res.body.id;
  });

  it("should get all tasks", async () => {
    const res = await request(app).get("/tasks");
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });

  it("should update task completion status", async () => {
    const res = await request(app)
      .patch(`/tasks/${testTaskId}`)
      .send({ completed: true });

    expect(res.statusCode).toEqual(200);
    expect(res.body.completed).toEqual(true);
  });

  it("should update task title", async () => {
    const res = await request(app)
      .patch(`/tasks/${testTaskId}`)
      .send({ title: "Updated Title" });

    expect(res.statusCode).toEqual(200);
    expect(res.body.title).toEqual("Updated Title");
  });

  it("should delete a task", async () => {
    const res = await request(app).delete(`/tasks/${testTaskId}`);
    expect(res.statusCode).toEqual(204);

    const getRes = await request(app).get("/tasks");
    const found = getRes.body.find(t => t.id === testTaskId);
    expect(found).toBeUndefined();
  });

  it("should return 400 for empty title on creation", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "" });
    expect(res.statusCode).toEqual(400);
  });

  it("should return 404 for non-existent task update", async () => {
    const res = await request(app)
      .patch("/tasks/non-existent-id")
      .send({ title: "Oops" });
    expect(res.statusCode).toEqual(404);
  });
});
