// src/app/app.server.module.ts
import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';
import { AppModule } from './app.module';
import { AppComponent } from './app';

// Importe os módulos do Material que são usados no servidor
import { MatToolbarModule } from '@angular/material/toolbar';

@NgModule({
  imports: [
    AppModule,
    ServerModule,
    MatToolbarModule // Mantenha os módulos do Material necessários
  ],
  bootstrap: [AppComponent],
})
export class AppServerModule {}
