import axios from 'axios';

const API_URL = 'http://localhost:8081/api/employees';

interface EmployeeData {
    fullName: string;
    email: string;
    phone: string;
    department: string;
    salary: number;
}

// GET - Retrieve all employees
export const getEmployees = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST - Add employee
export const addEmployee = async (employee: EmployeeData) => {
    const response = await axios.post(API_URL, employee);
    return response.data;
};

// GET - Retrieve employee by ID
export const getEmployeeById = async (id: string) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// PUT - Update employee
export const updateEmployee = async (
    id: string,
    employee: EmployeeData
) => {
    const response = await axios.put(`${API_URL}/${id}`, employee);
    return response.data;
};

// DELETE - Delete employee
export const deleteEmployee = async (id: number) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};