import express, { Request, Response } from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.send("<h1>Campus Merch Shop</h1><p>Welcome to the org booth.</p>")
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
