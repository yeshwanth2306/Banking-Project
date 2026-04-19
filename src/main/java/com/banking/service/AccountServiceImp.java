package com.banking.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.banking.dto.AccountDto;
import com.banking.dto.AccountMapper;
import com.banking.entity.Account;
import com.banking.repository.AccountRepository;

@Service
public class AccountServiceImp implements AccountService {
	@Autowired
	private AccountRepository accountRepository;
	
	@Override
	public AccountDto openAccount(AccountDto accountDto) {
		Account acc=AccountMapper.mapToAccount(accountDto);
		Account savedAccount = accountRepository.save(acc);
		return AccountMapper.maoToAccountDto(savedAccount);
	}

}
