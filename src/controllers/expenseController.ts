import { Request, Response } from "express";
import { prisma } from "../../prisma/lib/prisma";

export const getExpensesByCategory = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const expenseByCategorySummaryRaw = await prisma.expenseByCategory.findMany(
      {
        orderBy: {
          date: "desc",
        },
      },
    );
    const expenseByCategorySummary = expenseByCategorySummaryRaw.map(
      (item) => ({
        ...item,
        amount: item.amount.toString(),
      }),
    );

    res.json(expenseByCategorySummary);
  } catch (err) {
    res.status(500).json({ message: "Error fetching Expenses By Category" });
  }
};
