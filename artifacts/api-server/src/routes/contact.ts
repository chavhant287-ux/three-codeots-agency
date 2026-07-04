import { Router } from "express";
import { db, contactLeadsTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";

const contactRouter = Router();

contactRouter.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input: " + parsed.error.message });
    return;
  }

  const { name, mobile, email, service, budget, requirement } = parsed.data;

  const [lead] = await db
    .insert(contactLeadsTable)
    .values({ name, mobile, email, service, budget: budget ?? null, requirement })
    .returning({ id: contactLeadsTable.id });

  req.log.info({ leadId: lead.id }, "Contact lead created");

  res.status(201).json({
    success: true,
    message: "Thank you! We will get back to you within 24 hours.",
    id: lead.id,
  });
});

export default contactRouter;
