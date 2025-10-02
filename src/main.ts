import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

import { defineCustomElements as pwaElements } from '@ionic/pwa-elements/loader';
import { defineCustomElements as stripeElements } from 'stripe-pwa-elements/loader';
import { enableProdMode } from '@angular/core';

// Call the element loader after the platform has been bootstrapped
pwaElements(window);
stripeElements(window);

if (environment.production) {
  enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));
