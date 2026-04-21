import { Component, OnInit } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-account-component',
  standalone: false,
  templateUrl: './list-account-component.html',
  styleUrl: './list-account-component.css',
})
export class ListAccountComponent implements OnInit{

  accounts : Account[] =[];

  constructor(private accountService: AccountService ,private route : Router){}

  ngOnInit(): void {
   this.getAccounts();
  }

  private getAccounts(){
    this.accountService.getAccountsList().subscribe(
      data => {this.accounts = data;}
    )
  }
  
  deposit(accountNumber : number) {
    this.route.navigate(['/deposit',accountNumber])
}

  withdraw(accountNumber : number){
    this.route.navigate(['/withdraw',accountNumber]);
  }

  deleteAccount(accountNumber : number){
    this.accountService.deleteAccount(accountNumber).subscribe(
      data=>
      {this.getAccounts();}
    )
  }

  viewAccount(accountNumber : number){
    this.route.navigate(['/view-account',accountNumber])
  }
}
