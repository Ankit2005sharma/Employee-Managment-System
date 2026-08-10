package com.ems;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class EmployeeManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmployeeManagementApplication.class, args);
        System.out.println("\n-------------------------------------------------------------");
        System.out.println("🚀 Employee Management System Backend Started Successfully!");
        System.out.println("📍 REST API Base URL: http://localhost:8080/api/v1");
        System.out.println("📊 H2 Console: http://localhost:8080/h2-console");
        System.out.println("-------------------------------------------------------------\n");
    }
}
