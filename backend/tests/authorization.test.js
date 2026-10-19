
const jwt = require("jsonwebtoken");
const assert = require("node:assert/strict");

const BASE_URL = "http://localhost:5001";
const JWT_SECRET = process.env.JWT_SECRET;

async function testRoleDenied(role, userId, email) {
  assert.ok(JWT_SECRET, "JWT_SECRET is not configured");

  const token = jwt.sign(
    { userId, email, role },
    JWT_SECRET,
    { expiresIn: "2m" }
  );

  const response = await fetch(`${BASE_URL}/shipments`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const body = await response.json();

  assert.equal(response.status, 403);
  assert.equal(body.error, "Access denied");

  console.log(`PASS: ${role} cannot access /shipments`);
}

async function runTests() {
  await testRoleDenied(
    "Manufacturer",
    3,
    "manufacturer@supplychainx.com"
  );

  await testRoleDenied(
    "Retailer",
    4,
    "retailer@supplychainx.com"
  );
}

runTests().catch((error) => {
  console.error("FAIL:", error.message);
  process.exitCode = 1;
});
