CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    EmployeeName VARCHAR(100),
    DepartmentID INT,
    Salary DECIMAL(10,2)
);

CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY,
    DepartmentName VARCHAR(100)
);


INSERT INTO Employees VALUES
(1, 'Rahul', 101, 60000),
(2, 'Priya', 102, 55000),
(3, 'Arjun', 101, 75000),
(4, 'Sneha', 103, 45000),
(5, 'David', NULL, 50000),
(6, 'Kiran', 999, 65000);

INSERT INTO Departments VALUES
(101, 'IT'),
(102, 'HR'),
(103, 'Finance'),
(104, 'Marketing'),
(105, 'Sales');

Select e.EmployeeName, d.DepartmentName
From Employees e
Inner Join Departments d
On e.DepartmentID=d.DepartmentID;

Select e.EmployeeName, d.DepartmentName
From Employees e
Left Join Departments d
On e.DepartmentID=d.DepartmentID;

Select e.EmployeeName, d.DepartmentName
From Employees e
Right Join Departments d
On e.DepartmentID=d.DepartmentID;

Select e.EmployeeName, d.DepartmentName
From Employees e
Full Outer Join Departments d
On e.DepartmentID=d.DepartmentID;

WITH HighSalaryEmployees AS (
    SELECT EmployeeName, Salary
    FROM Employees
    WHERE Salary > 60000
)
SELECT * FROM HighSalaryEmployees;

WITH EmployeeDetails AS (
    SELECT e.EmployeeName, d.DepartmentName, e.Salary
    FROM Employees e
    INNER JOIN Departments d
        ON e.DepartmentID = d.DepartmentID
)
SELECT *
FROM EmployeeDetails
WHERE DepartmentName = 'IT';


Create Procedure GetAllmployees
AS
BEGIN
    Select * from Employees
END;

Exec GetAllmployees;


Create Procedure GetEmployeeByDepartment
    @DepartmentID INT
AS
Begin
    Select * from Employees
    Where DepartmentID=@DepartmentID;
End;

Exec GetEmployeeByDepartment 101;
Exec GetEmployeeByDepartment 102;


Create Procedure GetEmployeeBySalary
    @MinSalary Decimal(10,2),
    @MaxSalary Decimal(10,2)
AS
Begin
    Select EmployeeName, Salary from Employees
    Where Salary between @MinSalary and @MaxSalary;
End;


Exec GetEmployeeBySalary 50000,65000; 


Create Procedure GetHighSalaryEmployees
    @MinSalary Decimal(10,2)=50000
    
AS
Begin
    Select EmployeeName, Salary from Employees
    Where Salary>@MinSalary;
End;

Exec GetHighSalaryEmployees;
Exec GetHighSalaryEmployees 60000;




CREATE PROCEDURE FindEmployee
    @EmployeeID INT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM Employees
        WHERE EmployeeID = @EmployeeID
    )
    BEGIN
        SELECT *
        FROM Employees
        WHERE EmployeeID = @EmployeeID;
    END
    ELSE
    BEGIN
        PRINT 'Employee not found';
    END
END;
GO

EXEC FindEmployee 1;

EXEC FindEmployee 999;



