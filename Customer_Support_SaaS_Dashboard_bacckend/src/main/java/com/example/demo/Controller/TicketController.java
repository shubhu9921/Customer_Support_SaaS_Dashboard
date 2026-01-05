package com.example.demo.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import com.example.demo.Entity.Ticket;
import com.example.demo.Repo.TicketRepo;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.data.domain.Sort;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "http://localhost:3000")
public class TicketController {

    @Autowired
    private TicketRepo repo;

    @PostMapping
    public ResponseEntity<Ticket> create(@RequestBody @Valid Ticket t){
        t.setStatus("OPEN");
        return new ResponseEntity<>(repo.save(t), HttpStatus.CREATED);
    }

    @GetMapping
    public List<Ticket> getAll(){
        return repo.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    @GetMapping("/{id}")
    public Ticket getById(@PathVariable Long id){
        return repo.findById(id).orElseThrow();
    }

    @GetMapping("/search")
    public List<Ticket> search(@RequestParam String q){
        return repo.findByCustomerNameContainingIgnoreCaseOrSubjectContainingIgnoreCase(q,q);
    }

    @PutMapping("/{id}/status")
    public Ticket updateStatus(@PathVariable Long id,@RequestParam String status){
        Ticket t = repo.findById(id).orElseThrow();
        t.setStatus(status);
        return repo.save(t);
    }
}
