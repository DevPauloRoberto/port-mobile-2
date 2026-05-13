import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy, Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

/**
 * AppModule — Módulo raiz do aplicativo.
 * Inclui FormsModule e ReactiveFormsModule para uso de ngModel nos formulários.
 */
@NgModule({
    declarations: [AppComponent],
    imports: [
        BrowserModule,
        IonicModule.forRoot({
            mode: 'md', // Força Material Design para visual consistente entre iOS/Android
            animated: true
        }),
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule
    ],
    providers: [
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
    ],
    bootstrap: [AppComponent],
})
export class AppModule {
    constructor(router: Router) {
        // Log para debug de rotas
        console.log('🗺️ AppModule inicializado');
        console.log('Rotas disponíveis:', router.config);
    }
}
