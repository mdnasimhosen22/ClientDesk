// Server start: প্রথমে schema + seed (খালি হলে), তারপর listen।
import app from './app.js';
import { env } from './config/env.js';
import { seedIfEmpty } from './config/seed.js';

seedIfEmpty();

app.listen(env.port, () => {
  console.log(`ClientDesk API running at http://localhost:${env.port}`);
});
