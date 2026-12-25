package com.ems;

import com.ems.dto.DepartmentDto;
import com.ems.dto.EmployeeDto;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class EmsApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldLoadSeededDashboardStats() throws Exception {
        mockMvc.perform(get("/api/v1/dashboard/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalEmployees").value(6))
                .andExpect(jsonPath("$.activeEmployees").value(5))
                .andExpect(jsonPath("$.onLeaveEmployees").value(1))
                .andExpect(jsonPath("$.totalDepartments").value(5))
                .andExpect(jsonPath("$.totalPayroll").value(550000));
    }

    @Test
    void shouldSearchAndFilterEmployees() throws Exception {
        mockMvc.perform(get("/api/v1/employees")
                        .param("query", "alex")
                        .param("department", "Engineering")
                        .param("status", "ACTIVE"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].email").value("alex.rivers@company.com"));
    }

    @Test
    void shouldCreateUpdateAndDeleteEmployee() throws Exception {
        EmployeeDto newEmployee = new EmployeeDto(
                null,
                "Jordan",
                "Lee",
                "jordan.lee@company.com",
                "+1 555-0199",
                "QA Engineer",
                "Engineering",
                new BigDecimal("85000"),
                "ACTIVE",
                null
        );

        MvcResult createResult = mockMvc.perform(post("/api/v1/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newEmployee)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.email").value("jordan.lee@company.com"))
                .andReturn();

        EmployeeDto created = objectMapper.readValue(createResult.getResponse().getContentAsString(), EmployeeDto.class);
        created.setRole("Senior QA Engineer");
        created.setStatus("ON_LEAVE");

        mockMvc.perform(put("/api/v1/employees/{id}", created.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(created)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("Senior QA Engineer"))
                .andExpect(jsonPath("$.status").value("ON_LEAVE"));

        mockMvc.perform(delete("/api/v1/employees/{id}", created.getId()))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/employees/{id}", created.getId()))
                .andExpect(status().isNotFound());
    }

    @Test
    void shouldRejectInvalidAndDuplicateEmployee() throws Exception {
        EmployeeDto invalid = new EmployeeDto();
        invalid.setFirstName("");
        invalid.setEmail("not-an-email");

        mockMvc.perform(post("/api/v1/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", not(emptyOrNullString())))
                .andExpect(jsonPath("$.errors.email").exists());

        EmployeeDto duplicate = new EmployeeDto(
                null,
                "Alex",
                "Clone",
                "ALEX.RIVERS@company.com",
                "",
                "Engineer",
                "Engineering",
                new BigDecimal("90000"),
                "ACTIVE",
                null
        );

        mockMvc.perform(post("/api/v1/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(duplicate)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message", containsString("already exists")));
    }

    @Test
    void shouldSyncEmployeesOnDepartmentRenameAndProtectNonEmptyDelete() throws Exception {
        DepartmentDto newDept = new DepartmentDto(null, "Security", "sec", "Security team", 0);

        MvcResult createResult = mockMvc.perform(post("/api/v1/departments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newDept)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.code").value("SEC"))
                .andReturn();

        DepartmentDto created = objectMapper.readValue(createResult.getResponse().getContentAsString(), DepartmentDto.class);

        EmployeeDto secEmp = new EmployeeDto(
                null, "Sam", "Kerr", "sam.kerr@company.com", "",
                "AppSec Engineer", "Security", new BigDecimal("110000"), "ACTIVE", null
        );
        mockMvc.perform(post("/api/v1/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(secEmp)))
                .andExpect(status().isCreated());

        created.setName("InfoSec");
        mockMvc.perform(put("/api/v1/departments/{id}", created.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(created)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("InfoSec"))
                .andExpect(jsonPath("$.employeeCount").value(1));

        mockMvc.perform(delete("/api/v1/departments/{id}", created.getId()))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message", containsString("assigned")));
    }
}
