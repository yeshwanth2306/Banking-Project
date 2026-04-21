import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListAccountComponent } from './list-account-component/list-account-component';
import { OpenAccountComponent } from './open-account-component/open-account-component';
import { DepositComponenet } from './deposit-componenet/deposit-componenet';
import { WithDrawComponent } from './with-draw-component/with-draw-component';
import { ViewAccountComponent } from './view-account-component/view-account-component';

const routes: Routes = [
  {path:'accounts',component:ListAccountComponent},
  {path:'',redirectTo:'accounts',pathMatch:'full'},
  {path:'open-account',component:OpenAccountComponent},
  {path:'deposit/:accountNumber',component:DepositComponenet},
  {path:'withdraw/:accountNumber',component:WithDrawComponent},
  {path:'view-account/:accountNumber',component:ViewAccountComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
