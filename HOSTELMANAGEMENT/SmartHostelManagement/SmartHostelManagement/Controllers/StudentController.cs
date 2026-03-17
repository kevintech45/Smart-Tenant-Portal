using Microsoft.AspNetCore.Mvc;
using SmartHostelManagement.Data;
using SmartHostelManagement.Models;
using System.Linq;

namespace SmartHostelManagement.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentController : ControllerBase
    {
        private readonly HostelContext _context;

        public StudentController(HostelContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetStudents()
        {
            return Ok(_context.Students.ToList());
        }

        [HttpPost]
        public IActionResult AddStudent(Student student)
        {
            _context.Students.Add(student);
            _context.SaveChanges();
            return Ok(student);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteStudent(int id)
        {
            var student = _context.Students.Find(id);

            if (student == null)
                return NotFound();

            _context.Students.Remove(student);
            _context.SaveChanges();

            return Ok();
        }
        [HttpPut("{id}")]
        public IActionResult UpdateStudent(int id, Student updatedStudent)
        {
            var student = _context.Students.Find(id);

            if (student == null)
                return NotFound();

            student.Name = updatedStudent.Name;
            student.Course = updatedStudent.Course;
            student.RoomNumber = updatedStudent.RoomNumber;
            student.Phone = updatedStudent.Phone;

            _context.SaveChanges();

            return Ok(student);
        }
    }
}