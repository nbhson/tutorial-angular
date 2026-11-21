// Host — load remote module lúc runtime
import('mfe1/Module')
  .then((m) => m.FlightsModule)
  .then((routes) => router.config.push(...routes));
