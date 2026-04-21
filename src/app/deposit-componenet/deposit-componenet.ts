import { Component } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account-service';
import { ActivatedRoute, Router, TitleStrategy } from '@angular/router';

@Component({
  selector: 'app-deposit-componenet',
  standalone: false,
  templateUrl: './deposit-componenet.html',
  styleUrl: './deposit-componenet.css',
})
export class DepositComponenet {
accountNumber :number=0;
account : Account =new Account();
 
constructor(private accountService : AccountService,private route : Router,private router : ActivatedRoute){}

ngOnInit(){
  this.accountNumber = this.router.snapshot.params['accountNumber'];
  this.accountService.getAccountsByAccountNumber(this.accountNumber).subscribe(
    data => {
      this.account=data;
  })
}
onSubmit() {
  this.accountService.deposit(this.accountNumber,this.account.accountBalance).subscribe(
    data=>
    {
      this.account=data;
      this.route.navigate(['/accounts']);
    }
  )
}
}
