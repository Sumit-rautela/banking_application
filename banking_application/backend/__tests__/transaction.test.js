const request = require("supertest");
const app = require("../src/server");

describe("Transaction API", () => {
  let authToken;
  let accountId;

  beforeAll(async () => {
    // Login to get token
    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({ username: "test@example.com", password: "password123" });

    authToken = loginRes.body.token;
  });

  test("POST /api/transactions - deposit should succeed", async () => {
    const res = await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${authToken}`)
      .send({
        type: "deposit",
        toAccountId: "1234567890",
        amount: 500,
        description: "Test deposit",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("transactionId");
  });

  test("POST /api/transactions - withdrawal with insufficient balance should fail", async () => {
    const res = await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${authToken}`)
      .send({
        type: "withdrawal",
        fromAccountId: "1234567890",
        amount: 999999,
        description: "Test overdraw",
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("Insufficient balance");
  });
});
