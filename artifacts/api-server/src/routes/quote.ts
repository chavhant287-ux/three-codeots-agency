import { Router } from "express";
import { db, quoteRequestsTable } from "@workspace/db";
import { SubmitQuoteBody } from "@workspace/api-zod";

const quoteRouter = Router();

quoteRouter.post("/quote", async (req, res) => {
  const parsed = SubmitQuoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input: " + parsed.error.message });
    return;
  }

  const { name, mobile, email, service, budget, requirement } = parsed.data;

  const [request] = await db
    .insert(quoteRequestsTable)
    .values({ name, mobile, email, service, budget: budget ?? null, requirement })
    .returning({ id: quoteRequestsTable.id });

  req.log.info({ requestId: request.id }, "Quote request created");

  res.status(201).json({
    success: true,
    message: "Quote request received! We will send you a detailed quote within 12 hours.",
    id: request.id,
  });
});

export default quoteRouter;
