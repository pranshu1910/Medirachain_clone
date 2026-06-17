const request = require("supertest");
const app = require("../app");
const Note = require("../models/noteModel");

const api = "/api/note/notes";

beforeEach(async () => {
  await Note._reset();
});

describe("Notes API", () => {
  describe("POST /api/note/notes", () => {
    it("creates a note and returns 201", async () => {
      const res = await request(app)
        .post(api)
        .send({ title: "First note", content: "Hello world" });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.note).toMatchObject({
        title: "First note",
        content: "Hello world",
      });
      expect(res.body.note._id).toBeDefined();
      expect(res.body.note.createdAt).toBeDefined();
    });

    it("trims title and content", async () => {
      const res = await request(app)
        .post(api)
        .send({ title: "  spaced  ", content: "  body  " });

      expect(res.statusCode).toBe(201);
      expect(res.body.note.title).toBe("spaced");
      expect(res.body.note.content).toBe("body");
    });

    it("rejects a missing title with 400", async () => {
      const res = await request(app).post(api).send({ content: "no title" });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe("Please enter note title");
    });

    it("rejects a missing content with 400", async () => {
      const res = await request(app).post(api).send({ title: "no content" });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe("Please enter note content");
    });

    it("rejects content longer than 5000 characters with 400", async () => {
      const res = await request(app)
        .post(api)
        .send({ title: "too long", content: "x".repeat(5001) });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe("Content cannot exceed 5000 characters");
    });
  });

  describe("GET /api/note/notes", () => {
    it("returns all notes with a count", async () => {
      await request(app).post(api).send({ title: "a", content: "1" });
      await request(app).post(api).send({ title: "b", content: "2" });

      const res = await request(app).get(api);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.totalNotes).toBe(2);
      expect(res.body.notes).toHaveLength(2);
    });

    it("paginates with page and pageSize query params", async () => {
      for (let i = 0; i < 5; i++) {
        await request(app)
          .post(api)
          .send({ title: `note ${i}`, content: `body ${i}` });
      }

      const page1 = await request(app).get(`${api}?page=1&pageSize=2`);
      expect(page1.statusCode).toBe(200);
      expect(page1.body.totalNotes).toBe(5);
      expect(page1.body.page).toBe(1);
      expect(page1.body.pageSize).toBe(2);
      expect(page1.body.notes).toHaveLength(2);

      const page3 = await request(app).get(`${api}?page=3&pageSize=2`);
      expect(page3.body.notes).toHaveLength(1);
    });

    it("rejects an invalid page param with 400", async () => {
      const res = await request(app).get(`${api}?page=0`);

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe("page must be a valid number");
    });

    it("rejects an invalid pageSize param with 400", async () => {
      const res = await request(app).get(`${api}?pageSize=abc`);

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe("pageSize must be a valid number");
    });
  });

  describe("GET /api/note/notes/:id", () => {
    it("returns a single note", async () => {
      const created = await request(app)
        .post(api)
        .send({ title: "find me", content: "body" });
      const id = created.body.note._id;

      const res = await request(app).get(`${api}/${id}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.note._id).toBe(id);
      expect(res.body.note.title).toBe("find me");
    });

    it("returns 404 for an unknown id", async () => {
      const res = await request(app).get(`${api}/${"a".repeat(24)}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.message).toBe("Note Not Found");
    });

    it("returns 400 for a malformed id", async () => {
      const res = await request(app).get(`${api}/not-a-valid-id`);

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe("Invalid note id");
    });
  });

  describe("PUT /api/note/notes/:id", () => {
    it("updates an existing note", async () => {
      const created = await request(app)
        .post(api)
        .send({ title: "old", content: "old body" });
      const id = created.body.note._id;

      const res = await request(app)
        .put(`${api}/${id}`)
        .send({ title: "new", content: "new body" });

      expect(res.statusCode).toBe(200);
      expect(res.body.note.title).toBe("new");
      expect(res.body.note.content).toBe("new body");
    });

    it("returns 404 when updating an unknown id", async () => {
      const res = await request(app)
        .put(`${api}/${"b".repeat(24)}`)
        .send({ title: "x", content: "y" });

      expect(res.statusCode).toBe(404);
      expect(res.body.message).toBe("Note Not Found");
    });

    it("returns 400 when the body is invalid", async () => {
      const created = await request(app)
        .post(api)
        .send({ title: "keep", content: "keep" });
      const id = created.body.note._id;

      const res = await request(app).put(`${api}/${id}`).send({ title: "" });

      expect(res.statusCode).toBe(400);
    });
  });

  describe("DELETE /api/note/notes/:id", () => {
    it("deletes an existing note", async () => {
      const created = await request(app)
        .post(api)
        .send({ title: "delete me", content: "body" });
      const id = created.body.note._id;

      const res = await request(app).delete(`${api}/${id}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      const after = await request(app).get(api);
      expect(after.body.totalNotes).toBe(0);
    });

    it("returns 404 when deleting an unknown id", async () => {
      const res = await request(app).delete(`${api}/${"c".repeat(24)}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.message).toBe("Note Not Found");
    });
  });
});
