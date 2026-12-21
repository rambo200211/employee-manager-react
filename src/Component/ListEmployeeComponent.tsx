import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    getEmployees,
    deleteEmployee
} from '../services/EmployeeService';

interface Employee {
    id: number;
    fullName: string;
    email: string;
    phone: string;
    department: string;
    salary: number;
}

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState<Employee[]>([]);
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        getEmployees()
            .then((data) => {
                setEmployees(data);
            })
            .catch((error) => {
                console.error(error);
                setErrorMessage('Failed to load employees!');
            });
    }, []);

    // Navigate to Add Employee page
    const handleAddEmployee = () => {
        navigate('/add-employee');
    };

    // Navigate to Update Employee page
    const handleUpdate = (id: number) => {
        navigate(`/update-employee/${id}`);
    };

    // Delete employee
    const handleDelete = async (id: number) => {

        const confirmed = window.confirm(
            'Are you sure you want to delete this employee?'
        );

        if (!confirmed) {
            return;
        }

        try {

            setErrorMessage('');

            await deleteEmployee(id);

            setEmployees((prev) =>
                prev.filter((employee) => employee.id !== id)
            );

        } catch (error) {

            console.error('Failed to delete employee:', error);

            setErrorMessage('Failed to delete employee!');
        }
    };

    return (
        <div className="container mt-3">

            <h2 className="text-center text-dark my-3">
                List of Employees
            </h2>

            {errorMessage && (
                <div className="alert alert-danger">
                    {errorMessage}
                </div>
            )}

            <button
                className="btn btn-primary mb-3"
                onClick={handleAddEmployee}
            >
                Add Employee
            </button>

            <table className="table table-striped table-bordered">

                <thead className="table-dark">
                    <tr>
                        <th>Employee ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((employee) => (

                        <tr key={employee.id}>

                            <td>{employee.id}</td>
                            <td>{employee.fullName}</td>
                            <td>{employee.email}</td>
                            <td>{employee.phone}</td>
                            <td>{employee.department}</td>
                            <td>{employee.salary}</td>

                            <td>
                                <button
                                    className="btn btn-primary me-2"
                                    onClick={() =>
                                        handleUpdate(employee.id)
                                    }
                                >
                                    Update
                                </button>

                                <button
                                    className="btn btn-danger"
                                    onClick={() =>
                                        handleDelete(employee.id)
                                    }
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>

                    ))}
                </tbody>

            </table>
        </div>
    );
};

export default ListEmployeeComponent;