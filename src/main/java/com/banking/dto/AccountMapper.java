package com.banking.dto;

import com.banking.entity.Account;

public class AccountMapper {
	public static Account mapToAccount(AccountDto accountDto) {
		Account acc = new Account(
				accountDto.getAccountNumber(),
				accountDto.getCustomerName(),
				accountDto.getAccountBalance());
		return acc;
	}
public static AccountDto maoToAccountDto(Account account) {
	AccountDto acc= new AccountDto(
			account.getAccountNubmer(),
			account.getCustomerName(),
			account.getAccountBalance());
	return acc;
}
}
