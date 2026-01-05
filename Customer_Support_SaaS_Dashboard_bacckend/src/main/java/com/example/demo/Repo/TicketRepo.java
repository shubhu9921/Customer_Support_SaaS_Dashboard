package com.example.demo.Repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.Ticket;

public interface TicketRepo extends JpaRepository<Ticket, Long> {
    List<Ticket> findByCustomerNameContainingIgnoreCaseOrSubjectContainingIgnoreCase(String name, String subject);
}

