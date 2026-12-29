[HttpPost("enroll/{id}")]
public async Task<IActionResult> Enroll(int id, string courseName)
{
    await using var transaction =
        await _context.Database.BeginTransactionAsync();

    try
    {
        // Operation 1: Create course
        Course course = new Course
        {
            Name = courseName
        };

        _context.Courses.Add(course);
        await _context.SaveChangesAsync();

        // Operation 2: Find student
        var student = await _context.Student.FindAsync(id);

        if (student == null)
        {
            await transaction.RollbackAsync();

            return NotFound("Student not found. Course creation rolled back.");
        }

        student.CourseId = course.ID;

        await _context.SaveChangesAsync();

        // Both operations successful
        await transaction.CommitAsync();

        return Ok("Course created and student enrolled successfully.");
    }
    catch (Exception)
    {
        await transaction.RollbackAsync();

        return StatusCode(500, "Transaction failed.");
    }
}