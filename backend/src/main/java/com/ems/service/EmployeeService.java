package com.ems.service;

import com.ems.dto.DashboardStatsDto;
import com.ems.dto.EmployeeDto;

import java.util.List;

public interface EmployeeService {
    EmployeeDto createEmployee(EmployeeDto employeeDto);
    EmployeeDto getEmployeeById(Long employeeId);
    List<EmployeeDto> getAllEmployees();
    List<EmployeeDto> searchEmployees(String query, String dept, String status);
    EmployeeDto updateEmployee(Long employeeId, EmployeeDto updatedEmployee);
    void deleteEmployee(Long employeeId);
    DashboardStatsDto getDashboardStats();
}
