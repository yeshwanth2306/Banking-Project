import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Account } from './account';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  
  private baseURL = "http://localhost:8080/api/accounts";
  
  constructor(private httpClient : HttpClient){}

  getAccountsList() : Observable<Account[]>{
  return this.httpClient.get<Account[]>(`${this.baseURL}`);
  }

  openAccount(account :Account): Observable<Account>{
   return this.httpClient.post<Account>(`${this.baseURL}`,account);
  }

  getAccountsByAccountNumber(accountNumber: number): Observable<Account> {
    return this,this.httpClient.get<Account>(`${this.baseURL}/${accountNumber}`);
  }

  deposit(accountNumber : number, depositAmount : number):Observable<Account>{
    const request = {depositAmount};
    return this.httpClient.put<Account>(`${this.baseURL}/${accountNumber}/deposit`,request);
  }

  withdraw(accountNumber :number,withDrawAmount : number) : Observable<Account>{
    const request = {withDrawAmount};
    return this.httpClient.put<Account>(`${this.baseURL}/${accountNumber}/withdraw`,request);
  }

  deleteAccount(accountNumber :number): Observable<Account>{
    return this.httpClient.delete<Account>(`${this.baseURL}/${accountNumber}`);
  }
}

