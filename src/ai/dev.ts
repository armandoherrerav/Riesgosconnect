import { config } from 'dotenv';
config();

import '@/ai/flows/identify-vulnerabilities.ts';
import '@/ai/flows/generate-recommendations.ts';
import '@/ai/flows/analyze-risk.ts';