package com.ems.service.impl;

import com.ems.dto.DashboardStatsDto;
import com.ems.dto.EmployeeDto;
import com.ems.entity.Department;
import com.ems.entity.Employee;
import com.ems.exception.DuplicateResourceException;
import com.ems.exception.ResourceNotFoundException;
import com.ems.repository.DepartmentRepository;
import com.ems.repository.EmployeeRepository;
import com.ems.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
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
        String cleanEmail = employeeDto.getEmail().trim().toLowerCase();
        if (employeeRepository.existsByEmailIgnoreCase(cleanEmail)) {
            throw new DuplicateResourceException("Employee", "email", employeeDto.getEmail().trim());
        }

        Employee employee = mapToEntity(employeeDto);
        employee.setId(null);
        employee.setFirstName(employeeDto.getFirstName().trim());
        employee.setLastName(employeeDto.getLastName().trim());
        employee.setEmail(cleanEmail);
        employee.setPhone(employeeDto.getPhone() != null ? employeeDto.getPhone().trim() : null);
        employee.setRole(employeeDto.getRole().trim());
        employee.setDepartmentName(resolveCanonicalDepartmentName(employeeDto.getDepartmentName()));
        if (employee.getJoinDate() == null) {
            employee.setJoinDate(LocalDate.now());
        }
        if (employee.getStatus() == null || employee.getStatus().trim().isEmpty()) {
            employee.setStatus("ACTIVE");
        } else {
            employee.setStatus(employee.getStatus().trim().toUpperCase());
        }
        Employee savedEmployee = employeeRepository.save(employee);
        return mapToDto(savedEmployee);
    }

    @Override
    @Transactional(readOnly = true)
    public EmployeeDto getEmployeeById(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", employeeId));
        return mapToDto(employee);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDto> getAllEmployees() {
        List<Employee> employees = employeeRepository.findAll();
        return employees.stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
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

        String cleanEmail = updatedEmployee.getEmail().trim().toLowerCase();
        Optional<Employee> existingByEmail = employeeRepository.findByEmailIgnoreCase(cleanEmail);
        if (existingByEmail.isPresent() && !existingByEmail.get().getId().equals(employeeId)) {
            throw new DuplicateResourceException("Employee", "email", updatedEmployee.getEmail().trim());
        }

        employee.setFirstName(updatedEmployee.getFirstName().trim());
        employee.setLastName(updatedEmployee.getLastName().trim());
        employee.setEmail(cleanEmail);
        employee.setPhone(updatedEmployee.getPhone() != null ? updatedEmployee.getPhone().trim() : null);
        employee.setRole(updatedEmployee.getRole().trim());
        employee.setDepartmentName(resolveCanonicalDepartmentName(updatedEmployee.getDepartmentName()));
        employee.setSalary(updatedEmployee.getSalary());

        if (updatedEmployee.getStatus() != null && !updatedEmployee.getStatus().trim().isEmpty()) {
            employee.setStatus(updatedEmployee.getStatus().trim().toUpperCase());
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
    @Transactional(readOnly = true)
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

        Map<String, Long> employeesPerDepartment = new LinkedHashMap<>();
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

    private String resolveCanonicalDepartmentName(String departmentName) {
        String trimmed = departmentName.trim();
        return departmentRepository.findByNameIgnoreCase(trimmed)
                .map(Department::getName)
                .orElse(trimmed);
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
