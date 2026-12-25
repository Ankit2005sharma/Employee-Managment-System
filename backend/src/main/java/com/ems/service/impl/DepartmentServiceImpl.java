package com.ems.service.impl;

import com.ems.dto.DepartmentDto;
import com.ems.entity.Department;
import com.ems.entity.Employee;
import com.ems.exception.DuplicateResourceException;
import com.ems.exception.ResourceNotFoundException;
import com.ems.repository.DepartmentRepository;
import com.ems.repository.EmployeeRepository;
import com.ems.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;

    @Autowired
    public DepartmentServiceImpl(DepartmentRepository departmentRepository, EmployeeRepository employeeRepository) {
        this.departmentRepository = departmentRepository;
        this.employeeRepository = employeeRepository;
    }

    @Override
    public DepartmentDto createDepartment(DepartmentDto departmentDto) {
        String cleanName = departmentDto.getName().trim();
        String cleanCode = departmentDto.getCode().trim().toUpperCase();
        String cleanDescription = departmentDto.getDescription() != null ? departmentDto.getDescription().trim() : null;

        if (departmentRepository.existsByNameIgnoreCase(cleanName)) {
            throw new DuplicateResourceException("Department", "name", cleanName);
        }
        if (departmentRepository.existsByCodeIgnoreCase(cleanCode)) {
            throw new DuplicateResourceException("Department", "code", cleanCode);
        }

        Department department = new Department(null, cleanName, cleanCode, cleanDescription);
        Department savedDepartment = departmentRepository.save(department);
        return mapToDto(savedDepartment);
    }

    @Override
    @Transactional(readOnly = true)
    public DepartmentDto getDepartmentById(Long departmentId) {
        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Department", "id", departmentId));
        return mapToDto(department);
    }

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentDto> getAllDepartments() {
        List<Department> departments = departmentRepository.findAll();
        return departments.stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public DepartmentDto updateDepartment(Long departmentId, DepartmentDto updatedDepartment) {
        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Department", "id", departmentId));

        String previousName = department.getName();
        String cleanName = updatedDepartment.getName().trim();
        String cleanCode = updatedDepartment.getCode().trim().toUpperCase();
        String cleanDescription = updatedDepartment.getDescription() != null ? updatedDepartment.getDescription().trim() : null;

        Optional<Department> existingByName = departmentRepository.findByNameIgnoreCase(cleanName);
        if (existingByName.isPresent() && !existingByName.get().getId().equals(departmentId)) {
            throw new DuplicateResourceException("Department", "name", cleanName);
        }

        Optional<Department> existingByCode = departmentRepository.findByCodeIgnoreCase(cleanCode);
        if (existingByCode.isPresent() && !existingByCode.get().getId().equals(departmentId)) {
            throw new DuplicateResourceException("Department", "code", cleanCode);
        }

        department.setName(cleanName);
        department.setCode(cleanCode);
        department.setDescription(cleanDescription);

        Department savedDepartment = departmentRepository.save(department);

        if (!previousName.equals(cleanName)) {
            List<Employee> assignedEmployees = employeeRepository.findByDepartmentNameIgnoreCase(previousName);
            for (Employee employee : assignedEmployees) {
                employee.setDepartmentName(cleanName);
            }
            if (!assignedEmployees.isEmpty()) {
                employeeRepository.saveAll(assignedEmployees);
            }
        }

        return mapToDto(savedDepartment);
    }

    @Override
    public void deleteDepartment(Long departmentId) {
        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Department", "id", departmentId));

        long assignedCount = employeeRepository.countByDepartmentNameIgnoreCase(department.getName());
        if (assignedCount > 0) {
            throw new IllegalStateException(
                    String.format("Cannot delete department '%s' because %d employee(s) are assigned to it.",
                            department.getName(), assignedCount)
            );
        }

        departmentRepository.delete(department);
    }

    private DepartmentDto mapToDto(Department department) {
        long count = employeeRepository.countByDepartmentNameIgnoreCase(department.getName());
        return new DepartmentDto(
                department.getId(),
                department.getName(),
                department.getCode(),
                department.getDescription(),
                count
        );
    }
}
