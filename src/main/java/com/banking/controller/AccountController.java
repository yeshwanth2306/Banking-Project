package com.banking.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.banking.dto.AccountDto;
import com.banking.service.AccountService;

@RestController
@CrossOrigin(origins="http://localhost:4200")
@RequestMapping("/api/accounts")
public class AccountController {
	@Autowired
	private AccountService accountService;
	
	@PostMapping
	public ResponseEntity<AccountDto> openAccount(@RequestBody AccountDto accountDto){
		return new ResponseEntity<>(accountService.openAccount(accountDto),HttpStatus.CREATED);
	}
	
	@GetMapping("/{accountNumber}")
	public ResponseEntity<AccountDto> getAccountByNumber(@PathVariable int accountNumber){
		AccountDto accountDto = accountService.getAccountByAccountNumber(accountNumber);
		return ResponseEntity.ok(accountDto);
	}
	
	@PutMapping("/{accountNumber}/deposit")
	public ResponseEntity<AccountDto> deposit(@PathVariable int accountNumber,@RequestBody Map<String,Double> request){
		AccountDto accountDto= accountService.deposit(accountNumber, request.get("depositAmount"));
		return ResponseEntity.ok(accountDto);
	}
	
	@PutMapping("/{accountNumber}/withdraw")
	public ResponseEntity<AccountDto> withDraw(@PathVariable int accountNumber,@RequestBody Map<String,Double> request){
		AccountDto accountDto = accountService.withDraw(accountNumber,request.get("withDrawAmount"));
		return ResponseEntity.ok(accountDto);	
	}
	
	@GetMapping
	public ResponseEntity<List<AccountDto>> getallAccounts(){
		List<AccountDto> accountDtoList = accountService.getallAccounts();
		return ResponseEntity.ok(accountDtoList);
	}
	
	@DeleteMapping("/{accountNumber}")
	public ResponseEntity<Map<String,Boolean>> deleteAccount(@PathVariable int accountNumber){
		accountService.deleteAccount(accountNumber);
		Map<String,Boolean> response = new HashMap<String,Boolean>();
		response.put("Delete",Boolean.TRUE);
		return ResponseEntity.ok(response);
		
	}
}
