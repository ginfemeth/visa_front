import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),

  route("dossiers", "routes/dossiers.tsx", [
  index("routes/dossiers/_index.tsx"),
  route(":id", "routes/dossiers/$id.tsx", [
    index("routes/dossiers/$id._index.tsx"),
    route("files", "routes/dossiers/$id.files.tsx"),
  ]),
]),

] satisfies RouteConfig;
