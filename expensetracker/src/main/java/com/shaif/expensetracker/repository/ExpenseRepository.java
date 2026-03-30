package com.shaif.expensetracker.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.shaif.expensetracker.model.Expense;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
}