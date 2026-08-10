package com.ems.config;

import com.ems.entity.Department;
import com.ems.entity.Employee;
import com.ems.repository.DepartmentRepository;
import com.ems.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;

    @Autowired
    public DataInitializer(DepartmentRepository departmentRepository, EmployeeRepository employeeRepository) {
        this.departmentRepository = departmentRepository;
        this.employeeRepository = employeeRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (departmentRepository.count() == 0) {
            Department eng = new Department(null, "Engineering", "ENG", "Software design, cloud infrastructure, and technical R&D.");
            Department hr = new Department(null, "Human Resources", "HR", "Talent acquisition, employee wellness, and organizational development.");
            Department mkt = new Department(null, "Marketing", "MKT", "Brand strategy, growth marketing, and public relations.");
            Department fin = new Department(null, "Finance", "FIN", "Financial planning, accounting, and revenue operations.");
            Department des = new Department(null, "Design", "DES", "UI/UX product design, brand visuals, and user research.");

            departmentRepository.saveAll(Arrays.asList(eng, hr, mkt, fin, des));

            if (employeeRepository.count() == 0) {
                Employee e1 = new Employee(null, "Alex", "Rivers", "alex.rivers@company.com", "+1 555-0101", "Senior Frontend Engineer", "Engineering", new BigDecimal("95000"), "ACTIVE", LocalDate.of(2023, 1, 15));
                Employee e2 = new Employee(null, "Sarah", "Chen", "sarah.chen@company.com", "+1 555-0102", "Backend Architect", "Engineering", new BigDecimal("120000"), "ACTIVE", LocalDate.of(2022, 5, 20));
                Employee e3 = new Employee(null, "Marcus", "Vance", "marcus.vance@company.com", "+1 555-0103", "HR Business Partner", "Human Resources", new BigDecimal("75000"), "ACTIVE", LocalDate.of(2023, 3, 10));
                Employee e4 = new Employee(null, "Elena", "Rostova", "elena.r@company.com", "+1 555-0104", "Product Designer", "Design", new BigDecimal("88000"), "ACTIVE", LocalDate.of(2023, 8, 01));
                Employee e5 = new Employee(null, "David", "Miller", "david.m@company.com", "+1 555-0105", "Growth Marketing Lead", "Marketing", new BigDecimal("82000"), "ON_LEAVE", LocalDate.of(2023, 11, 12));
                Employee e6 = new Employee(null, "Sophia", "Taylor", "sophia.t@company.com", "+1 555-0106", "Financial Analyst", "Finance", new BigDecimal("90000"), "ACTIVE", LocalDate.of(2024, 2, 01));

                employeeRepository.saveAll(Arrays.asList(e1, e2, e3, e4, e5, e6));
            }
            System.out.println("✅ Initialized sample Departments and Employees data!");
        }
    }
}
