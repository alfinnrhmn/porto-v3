// Import this BEFORE any module that builds a zod schema. The Content Security Policy has no
// 'unsafe-eval', and zod probes `new Function` while a schema is being created unless told not to.
import { z } from 'astro/zod';

z.config({ jitless: true });
