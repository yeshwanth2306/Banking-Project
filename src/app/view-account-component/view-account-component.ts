import { Component } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-view-account-component',
  standalone: false,
  templateUrl: './view-account-component.html',
  styleUrl: './view-account-component.css',
})
export class ViewAccountComponent {

  accountNumber : number=0;
  account :Account = new Account();
  constructor(private accountService : AccountService,private route : ActivatedRoute,){}

   ngOnInit(){
    this.accountNumber = this.route.snapshot.params['accountNumber'];
    this.accountService.getAccountsByAccountNumber(this.accountNumber).subscribe(
      data =>
      {
        this.account = data;

      }
    )
  }
}


