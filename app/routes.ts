import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [

    index("routes/post-a.tsx"),
    
  
    route("post-b","routes/post-b.tsx"),
    route("post-c","routes/post-c.tsx")



] satisfies RouteConfig;
