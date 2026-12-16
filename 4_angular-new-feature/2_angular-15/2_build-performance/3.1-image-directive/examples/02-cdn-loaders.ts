// Cloudinary
import { provideCloudinaryLoader } from '@angular/common';

provideCloudinaryLoader('https://res.cloudinary.com/my-site')

// Custom loader
function customLoader(config: ImageLoaderConfig) {
  const width = config.width;
  return `https://my-cdn.com/${config.src}?w=${width}`;
}

provideImageLoader(customLoader)
