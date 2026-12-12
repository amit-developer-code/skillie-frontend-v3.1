/** Where the NestJS backend listens, for server-side requests. See .env.example. */
export const backendUrl = () => process.env.BACKEND_URL ?? "http://localhost:4000"
