declare namespace NodeJS {
  interface ProcessEnv {
    BACKEND_BASE_URL: string;
    SESSION_SECRET: string;
  }
}
