using Microsoft.AspNetCore.Mvc;
using SmartHostelManagement.Data;
using SmartHostelManagement.Models;

namespace SmartHostelManagement.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class VisitorController : ControllerBase
    {
        private readonly HostelContext _context;

        public VisitorController(HostelContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetVisitors()
        {
            return Ok(_context.Visitors.ToList());
        }

        [HttpPost]
        public IActionResult AddVisitor(Visitor visitor)
        {
            _context.Visitors.Add(visitor);
            _context.SaveChanges();
            return Ok(visitor);
        }
    }
}