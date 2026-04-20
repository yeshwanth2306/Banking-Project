package com.banking.service;

import java.util.List;

import com.banking.dto.AccountDto;

public interface AccountService {
	AccountDto openAccount(AccountDto accountDto);
	AccountDto getAccountByAccountNumber(long accountNumber);
	AccountDto deposit(Long accountNumber, double depositeAmount);
	AccountDto withDraw(Long accountNumber,double withDrawAmount);
	List<AccountDto> getallAccounts();
	void deleteAccount(Long accountNumber);
}
