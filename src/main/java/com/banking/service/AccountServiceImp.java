package com.banking.service;

import java.util.List;
import java.util.stream.Collectors;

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

	@Override
	public AccountDto getAccountByAccountNumber(long accountNumber) {
		Account acc = accountRepository.findById(accountNumber).orElseThrow(() -> new RuntimeException("Account does not Found"));
		return AccountMapper.maoToAccountDto(acc);	}

	@Override
	public AccountDto deposit(Long accountNumber, double depositAmount) {
		Account acc = accountRepository.findById(accountNumber).orElseThrow(() -> new RuntimeException("Account does not Found"));
		double currentBalance = acc.getAccountBalance() + depositAmount;
		acc.setAccountBalance(currentBalance);
		Account saveAccount = accountRepository.save(acc);
		return AccountMapper.maoToAccountDto(saveAccount);
	}

	@Override
	public AccountDto withDraw(Long accountNumber, double withDrawAmount) {
		Account acc = accountRepository.findById(accountNumber).orElseThrow(() -> new RuntimeException("Account does not Found"));
		if(acc.getAccountBalance()<withDrawAmount) {
			throw new RuntimeException("Insufficient Amount");
		}
		double currentBalance = acc.getAccountBalance() - withDrawAmount;
		acc.setAccountBalance(currentBalance);
		Account savedAccount = accountRepository.save(acc);
		return AccountMapper.maoToAccountDto(savedAccount);
	}

	@Override
	public List<AccountDto> getallAccounts() {
		return accountRepository.findAll().stream().map((account) -> AccountMapper.maoToAccountDto(account)).collect(Collectors.toList());
	}

	@Override
	public void deleteAccount(Long accountNumber) {
		Account acc = accountRepository.findById(accountNumber).orElseThrow(() -> new RuntimeException("Account does not Found"));
		accountRepository.delete(acc);
	}

}
