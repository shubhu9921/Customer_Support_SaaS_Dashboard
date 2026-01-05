package com.example.demo.Entity;

import java.time.LocalDateTime;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;


@Entity
public class Ticket {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String customerName;

    @NotBlank
    private String subject;

    @NotBlank
    private String description;

    private String status;

    private LocalDateTime createdAt = LocalDateTime.now();
    
    public Ticket() { } 

	public Ticket(Long id, @NotBlank String customerName, @NotBlank String subject, @NotBlank String description,
			String status, LocalDateTime createdAt) {
		super();
		this.id = id;
		this.customerName = customerName;
		this.subject = subject;
		this.description = description;
		this.status = status;
		this.createdAt = createdAt;
	}

	

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getCustomerName() {
		return customerName;
	}

	public void setCustomerName(String customerName) {
		this.customerName = customerName;
	}

	public String getSubject() {
		return subject;
	}

	public void setSubject(String subject) {
		this.subject = subject;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	@Override
	public String toString() {
		return "Ticket [id=" + id + ", customerName=" + customerName + ", subject=" + subject + ", description="
				+ description + ", status=" + status + ", createdAt=" + createdAt + "]";
	}
    
    
}
