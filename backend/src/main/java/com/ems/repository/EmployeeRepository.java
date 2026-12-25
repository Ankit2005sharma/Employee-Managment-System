package com.ems.repository;

import com.ems.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    
    List<Employee> findByDepartmentName(String departmentName);

    List<Employee> findByDepartmentNameIgnoreCase(String departmentName);
    
    List<Employee> findByStatus(String status);
    
    long countByDepartmentName(String departmentName);

    long countByDepartmentNameIgnoreCase(String departmentName);
    
    long countByStatus(String status);

    boolean existsByEmail(String email);

    boolean existsByEmailIgnoreCase(String email);

    Optional<Employee> findByEmailIgnoreCase(String email);

    @Query("SELECT e FROM Employee e WHERE " +
           "(:query IS NULL OR LOWER(e.firstName) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(e.lastName) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(e.email) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(e.role) LIKE LOWER(CONCAT('%', :query, '%'))) AND " +
           "(:dept IS NULL OR LOWER(e.departmentName) = LOWER(:dept)) AND " +
           "(:status IS NULL OR LOWER(e.status) = LOWER(:status))")
    List<Employee> searchEmployees(@Param("query") String query, 
                                  @Param("dept") String dept, 
                                  @Param("status") String status);
}
