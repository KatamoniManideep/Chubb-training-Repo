// using System;
// using Microsoft.Data.Sqlite;

// class Program
// {
//     public static void Main(string[] args)
//     {
//         string connectionString = "Data Source=TrainingDb.db";

//         Console.Write("Enter product name: ");

//         string name = Console.ReadLine()!;

//         using SqliteConnection connection =
//             new SqliteConnection(connectionString);

//         connection.Open();

//         string query =
//             "SELECT * FROM Products WHERE Name = @Name";

//         using SqliteCommand command =
//             new SqliteCommand(query, connection);

//         command.Parameters.Add("@Name", SqliteType.Text).Value = name;

//         using SqliteDataReader reader =
//             command.ExecuteReader();

//         if (!reader.HasRows)
//         {
//             Console.WriteLine("No products found");
//         }

//         while (reader.Read())
//         {
//             Console.WriteLine(
//                 $"{reader["Name"]} - {reader["Price"]}"
//             );
//         }
//     }
// }

// using System;
// using Dapper;
// using Microsoft.Data.Sqlite;

// class Product
// {
//     public int Id { get; set; }
//     public string Name { get; set; } = "";
//     public int Price { get; set; }
//     public int Quantity { get; set; }
// }

// class Program
// {
//     public static void Main(string[] args)
//     {
//         string connectionString = "Data Source=TrainingDb.db";

//         using SqliteConnection connection =
//             new SqliteConnection(connectionString);

//         connection.Open();

//         // 1. CREATE

//         string insertQuery = @"INSERT INTO Products (Name, Price, Quantity)
//                                VALUES (@Name, @Price, @Quantity);
//                                SELECT last_insert_rowid();";

//         int id = connection.QuerySingle<int>(insertQuery, new
//         {
//             Name = "Webcam",
//             Price = 3000,
//             Quantity = 10
//         });

//         Console.WriteLine("Product created with ID: " + id);

//         // 2. READ ALL

//         var products = connection.Query<Product>(
//             "SELECT * FROM Products ORDER BY Id");

//         Console.WriteLine("\nAll Products:");

//         foreach (var product in products)
//         {
//             Console.WriteLine(
//                 $"{product.Id} - {product.Name} - {product.Price} - {product.Quantity}");
//         }

//         // 3. UPDATE

//         int updated = connection.Execute(
//             "UPDATE Products SET Price = @Price WHERE Id = @Id",
//             new { Price = 3500, Id = id });

//         Console.WriteLine("\nRows updated: " + updated);

//         // 4. READ BY ID

//         var item = connection.QuerySingleOrDefault<Product>(
//             "SELECT * FROM Products WHERE Id = @Id",
//             new { Id = id });

//         if (item != null)
//         {
//             Console.WriteLine($"{item.Name} - {item.Price}");
//         }

//         // 5. DELETE

//         int deleted = connection.Execute(
//             "DELETE FROM Products WHERE Id = @Id",
//             new { Id = id });

//         Console.WriteLine("\nRows deleted: " + deleted);
//     }
// }


using System;
using System.Threading.Tasks;
using Dapper;
using Microsoft.Data.Sqlite;

class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
    public int Quantity { get; set; }
}

class Program
{
    public static async Task Main(string[] args)
    {
        string connectionString = "Data Source=TrainingDb.db";

        using SqliteConnection connection =
            new SqliteConnection(connectionString);

        await connection.OpenAsync();

        Console.WriteLine("Connected successfully");

        // Insert asynchronously

        int rows = await connection.ExecuteAsync(
            "INSERT INTO Products (Name, Price, Quantity) VALUES (@Name, @Price, @Quantity)",
            new
            {
                Name = "USB Cable",
                Price = 500,
                Quantity = 10
            });

        Console.WriteLine("Rows inserted: " + rows);

        // Read asynchronously

        var products = await connection.QueryAsync<Product>(
            "SELECT * FROM Products ORDER BY Id");

        foreach (var product in products)
        {
            Console.WriteLine(
                $"{product.Id} - {product.Name} - {product.Price}");
        }

        Console.WriteLine("Execution completed");
    }
}