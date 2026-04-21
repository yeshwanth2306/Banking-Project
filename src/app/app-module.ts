import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ListAccountComponent } from './list-account-component/list-account-component';
import { OpenAccountComponent } from './open-account-component/open-account-component';
import { DepositComponenet } from './deposit-componenet/deposit-componenet';
import { WithDrawComponent } from './with-draw-component/with-draw-component';
import { ViewAccountComponent } from './view-account-component/view-account-component';

@NgModule({
  declarations: [
    App,
    ListAccountComponent,
    OpenAccountComponent,
    DepositComponenet,
    WithDrawComponent,
    ViewAccountComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
