import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("exam/:examId", "routes/exam.tsx"),
] satisfies RouteConfig;
