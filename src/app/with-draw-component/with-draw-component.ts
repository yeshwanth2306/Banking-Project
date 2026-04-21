import { Component } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-with-draw-component',
  standalone: false,
  templateUrl: './with-draw-component.html',
  styleUrl: './with-draw-component.css',
})
export class WithDrawComponent {
  accountNumber : number=0;
  account :Account =new Account();

  constructor(private accountService: AccountService,private route :ActivatedRoute,private router : Router){}

  ngOnInit(){
    this.accountNumber = this.route.snapshot.params['accountNumber'];
    this.accountService.getAccountsByAccountNumber(this.accountNumber).subscribe(
      data =>
      {this.account=data;}
    )
  }

  onSubmit(){
    this.accountService.withdraw(this.accountNumber,this.account.accountBalance).subscribe(
      data =>
      {this.account=data;
        this.router.navigate(['/accounts'])
      }
    )
  }
}
