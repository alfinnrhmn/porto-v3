/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    /** Correlates the log lines of one request (also sent back as the X-Request-Id header). */
    requestId: string;
  }
}
