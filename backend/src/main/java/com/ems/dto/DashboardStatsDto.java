package com.ems.dto;

import java.math.BigDecimal;
import java.util.Map;

public class DashboardStatsDto {
    private long totalEmployees;
    private long activeEmployees;
    private long onLeaveEmployees;
    private long totalDepartments;
    private BigDecimal totalPayroll;
    private Map<String, Long> employeesPerDepartment;

    public DashboardStatsDto() {
    }

    public DashboardStatsDto(long totalEmployees, long activeEmployees, long onLeaveEmployees, long totalDepartments, BigDecimal totalPayroll, Map<String, Long> employeesPerDepartment) {
        this.totalEmployees = totalEmployees;
        this.activeEmployees = activeEmployees;
        this.onLeaveEmployees = onLeaveEmployees;
        this.totalDepartments = totalDepartments;
        this.totalPayroll = totalPayroll;
        this.employeesPerDepartment = employeesPerDepartment;
    }

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getActiveEmployees() {
        return activeEmployees;
    }

    public void setActiveEmployees(long activeEmployees) {
        this.activeEmployees = activeEmployees;
    }

    public long getOnLeaveEmployees() {
        return onLeaveEmployees;
    }

    public void setOnLeaveEmployees(long onLeaveEmployees) {
        this.onLeaveEmployees = onLeaveEmployees;
    }

    public long getTotalDepartments() {
        return totalDepartments;
    }

    public void setTotalDepartments(long totalDepartments) {
        this.totalDepartments = totalDepartments;
    }

    public BigDecimal getTotalPayroll() {
        return totalPayroll;
    }

    public void setTotalPayroll(BigDecimal totalPayroll) {
        this.totalPayroll = totalPayroll;
    }

    public Map<String, Long> getEmployeesPerDepartment() {
        return employeesPerDepartment;
    }

    public void setEmployeesPerDepartment(Map<String, Long> employeesPerDepartment) {
        this.employeesPerDepartment = employeesPerDepartment;
    }
}
