import React, { useState, useEffect } from 'react';

import {
    useNavigate,
    useParams
} from 'react-router-dom';

import {
    addEmployee,
    getEmployeeById,
    updateEmployee
} from '../services/EmployeeService';

const AddEmployeeComponent: React.FC = () => {

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [department, setDepartment] = useState('');
    const [salary, setSalary] = useState('');

    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const { id } = useParams<{ id: string }>();

    // Retrieve existing employee details
    useEffect(() => {

        if (id) {

            const fetchEmployee = async () => {

                try {

                    setLoading(true);

                    const employee = await getEmployeeById(id);

                    setFullName(employee.fullName);
                    setEmail(employee.email);
                    setPhone(employee.phone);
                    setDepartment(employee.department);
                    setSalary(String(employee.salary));

                } catch (error) {

                    console.error(error);

                    setErrorMessage(
                        'Failed to load employee details!'
                    );

                } finally {
                    setLoading(false);
                }
            };

            fetchEmployee();

        } else {

            setFullName('');
            setEmail('');
            setPhone('');
            setDepartment('');
            setSalary('');
        }

    }, [id]);

    // Handle Add and Update operations
    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        setErrorMessage('');

        // Required field validation
        if (
            !fullName.trim() ||
            !email.trim() ||
            !phone.trim() ||
            !department.trim() ||
            !salary
        ) {
            setErrorMessage('All fields are required!');
            return;
        }

        // Phone number validation
        if (!/^\d{10}$/.test(phone)) {
            setErrorMessage(
                'Phone number must contain exactly 10 digits!'
            );
            return;
        }

        // Salary validation
        if (!Number.isFinite(Number(salary)) || Number(salary) <= 0) {
            setErrorMessage('Salary must be positive!');
            return;
        }

        const employee = {
            fullName,
            email,
            phone,
            department,
            salary: Number(salary)
        };

        try {

            setLoading(true);

            if (id) {

                await updateEmployee(id, employee);

            } else {

                await addEmployee(employee);
            }

            navigate('/');

        } catch (error) {

            console.error('Failed to save employee:', error);

            setErrorMessage(
                'An error occurred while saving the employee.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-3">

            <h3 className="text-primary text-center">

                {id ? 'Update Employee' : 'Add Employee'}

            </h3>

            {errorMessage && (
                <div className="alert alert-danger">
                    {errorMessage}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="card p-3 shadow"
            >

                <div className="form-group mb-3">
                    <label htmlFor="fullName">
                        Full Name
                    </label>

                    <input
                        type="text"
                        id="fullName"
                        className="form-control"
                        value={fullName}
                        onChange={(e) =>
                            setFullName(e.target.value)
                        }
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="email">
                        Email
                    </label>

                    <input
                        type="email"
                        id="email"
                        className="form-control"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="phone">
                        Phone
                    </label>

                    <input
                        type="tel"
                        id="phone"
                        className="form-control"
                        value={phone}
                        onChange={(e) =>
                            setPhone(e.target.value)
                        }
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="department">
                        Department
                    </label>

                    <input
                        type="text"
                        id="department"
                        className="form-control"
                        value={department}
                        onChange={(e) =>
                            setDepartment(e.target.value)
                        }
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="salary">
                        Salary
                    </label>

                    <input
                        type="number"
                        id="salary"
                        className="form-control"
                        value={salary}
                        onChange={(e) =>
                            setSalary(e.target.value)
                        }
                        min="0.01"
                        step="0.01"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                >

                    {loading
                        ? 'Please wait...'
                        : id
                            ? 'Update Employee'
                            : 'Add Employee'
                    }

                </button>

                <button
                    type="button"
                    className="btn btn-secondary mt-2"
                    onClick={() => navigate('/')}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
};

export default AddEmployeeComponent;