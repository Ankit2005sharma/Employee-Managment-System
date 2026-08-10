package com.ems.service.impl;

import com.ems.dto.DashboardStatsDto;
import com.ems.dto.EmployeeDto;
import com.ems.entity.Department;
import com.ems.entity.Employee;
import com.ems.exception.ResourceNotFoundException;
import com.ems.repository.DepartmentRepository;
import com.ems.repository.EmployeeRepository;
import com.ems.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    @Autowired
    public EmployeeServiceImpl(EmployeeRepository employeeRepository, DepartmentRepository departmentRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    @Override
    public EmployeeDto createEmployee(EmployeeDto employeeDto) {
        Employee employee = mapToEntity(employeeDto);
        if (employee.getJoinDate() == null) {
            employee.setJoinDate(LocalDate.now());
        }
        if (employee.getStatus() == null || employee.getStatus().trim().isEmpty()) {
            employee.setStatus("ACTIVE");
        }
        Employee savedEmployee = employeeRepository.save(employee);
        return mapToDto(savedEmployee);
    }

    @Override
    public EmployeeDto getEmployeeById(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", employeeId));
        return mapToDto(employee);
    }

    @Override
    public List<EmployeeDto> getAllEmployees() {
        List<Employee> employees = employeeRepository.findAll();
        return employees.stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<EmployeeDto> searchEmployees(String query, String dept, String status) {
        String cleanQuery = (query != null && !query.trim().isEmpty()) ? query.trim() : null;
        String cleanDept = (dept != null && !dept.trim().isEmpty() && !dept.equalsIgnoreCase("ALL")) ? dept.trim() : null;
        String cleanStatus = (status != null && !status.trim().isEmpty() && !status.equalsIgnoreCase("ALL")) ? status.trim() : null;

        List<Employee> employees = employeeRepository.searchEmployees(cleanQuery, cleanDept, cleanStatus);
        return employees.stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public EmployeeDto updateEmployee(Long employeeId, EmployeeDto updatedEmployee) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", employeeId));

        employee.setFirstName(updatedEmployee.getFirstName());
        employee.setLastName(updatedEmployee.getLastName());
        employee.setEmail(updatedEmployee.getEmail());
        employee.setPhone(updatedEmployee.getPhone());
        employee.setRole(updatedEmployee.getRole());
        employee.setDepartmentName(updatedEmployee.getDepartmentName());
        employee.setSalary(updatedEmployee.getSalary());
        
        if (updatedEmployee.getStatus() != null) {
            employee.setStatus(updatedEmployee.getStatus());
        }
        if (updatedEmployee.getJoinDate() != null) {
            employee.setJoinDate(updatedEmployee.getJoinDate());
        }

        Employee savedEmployee = employeeRepository.save(employee);
        return mapToDto(savedEmployee);
    }

    @Override
    public void deleteEmployee(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", employeeId));
        employeeRepository.delete(employee);
    }

    @Override
    public DashboardStatsDto getDashboardStats() {
        List<Employee> employees = employeeRepository.findAll();
        List<Department> departments = departmentRepository.findAll();

        long totalEmployees = employees.size();
        long activeEmployees = employees.stream().filter(e -> "ACTIVE".equalsIgnoreCase(e.getStatus())).count();
        long onLeaveEmployees = employees.stream().filter(e -> "ON_LEAVE".equalsIgnoreCase(e.getStatus())).count();
        long totalDepartments = departments.size();

        BigDecimal totalPayroll = employees.stream()
                .map(e -> e.getSalary() != null ? e.getSalary() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Long> employeesPerDepartment = new HashMap<>();
        for (Department dept : departments) {
            long count = employees.stream()
                    .filter(e -> dept.getName().equalsIgnoreCase(e.getDepartmentName()))
                    .count();
            employeesPerDepartment.put(dept.getName(), count);
        }

        return new DashboardStatsDto(
                totalEmployees,
                activeEmployees,
                onLeaveEmployees,
                totalDepartments,
                totalPayroll,
                employeesPerDepartment
        );
    }

    private EmployeeDto mapToDto(Employee employee) {
        return new EmployeeDto(
                employee.getId(),
                employee.getFirstName(),
                employee.getLastName(),
                employee.getEmail(),
                employee.getPhone(),
                employee.getRole(),
                employee.getDepartmentName(),
                employee.getSalary(),
                employee.getStatus(),
                employee.getJoinDate()
        );
    }

    private Employee mapToEntity(EmployeeDto dto) {
        return new Employee(
                dto.getId(),
                dto.getFirstName(),
                dto.getLastName(),
                dto.getEmail(),
                dto.getPhone(),
                dto.getRole(),
                dto.getDepartmentName(),
                dto.getSalary(),
                dto.getStatus(),
                dto.getJoinDate()
        );
    }
}
