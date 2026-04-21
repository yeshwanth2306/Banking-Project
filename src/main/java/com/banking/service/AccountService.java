package com.banking.service;

import java.util.List;

import com.banking.dto.AccountDto;

public interface AccountService {
	AccountDto openAccount(AccountDto accountDto);
	AccountDto getAccountByAccountNumber(int accountNumber);
	AccountDto deposit(int accountNumber, double depositeAmount);
	AccountDto withDraw(int accountNumber,double withDrawAmount);
	List<AccountDto> getallAccounts();
	void deleteAccount(int accountNumber);
}
