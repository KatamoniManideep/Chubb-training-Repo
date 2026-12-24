# .NET Core and ASP.NET Core 

## 1. What is .NET Core?

**.NET Core** is an open-source, cross-platform development framework
from Microsoft. It is used to build applications that run on Windows,
Linux, and macOS.

It provides the runtime, libraries, and tools needed to build and run
applications using languages such as C#.

**Key features**

-   **Cross-platform:** Runs on Windows, Linux, and macOS.
-   **Open-source:** Its source code is publicly available.
-   **High performance:** Designed for efficient application execution.
-   **Multiple application types:** Supports web APIs, web apps, desktop
    apps, cloud services, and more.

> **Note:** .NET Core was renamed to **.NET** starting with .NET 5. The
> term ".NET Core" commonly refers to the earlier versions.

------------------------------------------------------------------------

## 2. What is MVC in ASP.NET?

**MVC (Model--View--Controller)** is a software design pattern used to
organize an application into three parts. ASP.NET Core MVC uses this
pattern to build web applications.

### Main components

  Component        Responsibility
  ---------------- -------------------------------------------------------------------------------
  **Model**        Holds application data and business rules.
  **View**         Displays the user interface (HTML).
  **Controller**   Receives user requests, works with the model, and selects a response or view.

### How MVC works

``` mermaid
flowchart TD
    A[User / Browser] -->|Request| B[Controller]
    B -->|Reads or updates| C[Model]
    C -->|Data| B
    B -->|Selects| D[View]
    D -->|HTML response| A
```

**Example:** In a student management application:

-   `Student` is the **Model**.
-   A page displaying student details is the **View**.
-   `StudentController` handles requests such as displaying or adding
    students.

**Why use MVC?**

-   Separates application responsibilities.
-   Makes code easier to maintain and test.
-   Allows the user interface and business logic to be developed
    separately.

------------------------------------------------------------------------

## 3. What is Web API in .NET Core? 

A **Web API** is an HTTP-based interface that allows different
applications to communicate and exchange data. ASP.NET Core Web API is
used to build APIs, commonly returning data in JSON format.

A frontend application, mobile app, or another backend can call the API
using HTTP methods.

### Common HTTP methods

  Method     Purpose         Example
  ---------- --------------- ------------------
  `GET`      Retrieve data   Get all students
  `POST`     Create data     Add a student
  `PUT`      Update data     Update a student
  `DELETE`   Delete data     Remove a student

### How a Web API request works

``` mermaid
flowchart LR
    A[Client: Angular / Mobile App] -->|HTTP request| B[ASP.NET Core Web API]
    B --> C[Business Logic]
    C --> D[Database]
    D --> C
    C --> B
    B -->|JSON response| A
```

**Example:** A client sends `GET /api/students`. The API retrieves
student records and returns them as JSON.

**MVC vs Web API:** MVC commonly returns views (HTML pages), while a Web
API commonly returns data (such as JSON) for clients to display.

------------------------------------------------------------------------

## 4. What is Entity Framework? 

**Entity Framework (EF)** is an Object-Relational Mapper (ORM) for .NET.
It allows developers to work with database data using .NET objects
instead of writing SQL for every database operation.

For example, a `Student` C# class can represent a `Students` table in a
relational database.

### Basic idea

``` mermaid
flowchart LR
    A[C# Objects / Entities] <--> B[Entity Framework]
    B <--> C[Relational Database]
```

**Example using Entity Framework Core:**

``` csharp
public class Student
{
    public int Id { get; set; }
    public string Name { get; set; }
}
```

A `DbContext` represents a session with the database:

``` csharp
public class AppDbContext : DbContext
{
    public DbSet<Student> Students { get; set; }

    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }
}
```

`DbSet<Student>` represents the collection of student entities that can
be queried and saved.

------------------------------------------------------------------------

## 5. What are the advantages of using EF Core? 

**Entity Framework Core (EF Core)** is the modern, lightweight,
cross-platform version of Entity Framework. It helps .NET applications
interact with supported databases through C# code.

### Advantages

1.  **Less SQL code:** Common database operations can be written using
    C# and LINQ.
2.  **Productivity:** CRUD operations are easier to implement.
3.  **LINQ support:** Query data using strongly typed C# expressions.
4.  **Migrations:** Manage database schema changes through code.
5.  **Change tracking:** Tracks changes to entities and can save them to
    the database.
6.  **Multiple database providers:** Supports databases such as SQL
    Server, SQLite, and PostgreSQL through providers.
7.  **Maintainability:** Keeps much of the data-access code organized
    around entities and a `DbContext`.

### Example: CRUD using EF Core

``` csharp
// Create
context.Students.Add(new Student { Name = "Rahul" });
await context.SaveChangesAsync();

// Read
var students = await context.Students.ToListAsync();

// Update
var student = await context.Students.FindAsync(1);
if (student != null)
{
    student.Name = "Rahul Kumar";
    await context.SaveChangesAsync();
}

// Delete
var studentToDelete = await context.Students.FindAsync(1);
if (studentToDelete != null)
{
    context.Students.Remove(studentToDelete);
    await context.SaveChangesAsync();
}
```

