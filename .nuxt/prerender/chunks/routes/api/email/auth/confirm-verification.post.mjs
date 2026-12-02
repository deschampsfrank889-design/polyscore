import { defineEventHandler, readBody, createError } from 'file:///Users/icon/ico/polyscore/node_modules/h3/dist/index.mjs';
import jwt from 'file:///Users/icon/ico/polyscore/node_modules/jsonwebtoken/index.js';

const JWT_SECRET = process.env.JWT_SECRET || "ghvbjhhbjhbjbyuybubybyytvvtvgvyvbubhubyvtuiuh78g87gyububyubbuyvtvvytvuyvyg78gy";
const confirmVerification_post = defineEventHandler(async (event) => {
  if (event.node.req.method === "OPTIONS") {
    return "";
  }
  const { token } = await readBody(event);
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return { success: true, ...decoded };
  } catch (err) {
    throw createError({ statusCode: 401, message: "Invalid or expired token" });
  }
});

export { confirmVerification_post as default };
//# sourceMappingURL=confirm-verification.post.mjs.map
