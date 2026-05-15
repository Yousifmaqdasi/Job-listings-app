import express from "express";
import { Request, Response, NextFunction } from "express";
import userRouter from "./routes/usersRoutes";
import jobApiRouter from "./routes/jobsApiRoutes";
import { authRouter } from "./routes/authRoutes";
import { jobRouter } from "./routes/userJobsRoutes";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Welcome to my HomePage");
});

app.use("/api/users", userRouter);
app.use("/api/jobs", jobApiRouter);
app.use("/api/auth", authRouter);
app.use("/api/userjobs", jobRouter);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// ERROR HANDLERS //
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: "Not found" });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.status(err.status || 500).json({ message: err.message });
});
// ERROR HANDLERS //

export default app;
