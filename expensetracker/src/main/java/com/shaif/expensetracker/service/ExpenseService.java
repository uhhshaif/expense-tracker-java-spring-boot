package com.shaif.expensetracker.service;

import org.springframework.stereotype.Service;

import com.shaif.expensetracker.model.Expense;
import com.shaif.expensetracker.repository.ExpenseRepository;
import java.util.List;

@Service
public class ExpenseService {
    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }
    public Expense saveExpense( Expense expense){
        return expenseRepository.save(expense);
    }
    public List<Expense> getAllExpenses(){
        return expenseRepository.findAll();
    }
    public Expense getExpenseById(Long id){
        return expenseRepository.findById(id).orElse(null);
    }
    public void deleteExpense(Long id){
        expenseRepository.deleteById(id);
    }
}
