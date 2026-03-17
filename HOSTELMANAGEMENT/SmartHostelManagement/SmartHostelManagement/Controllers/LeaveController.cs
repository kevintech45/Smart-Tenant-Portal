using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Microsoft.AspNetCore.Mvc;
using SmartHostelManagement.Data;
using SmartHostelManagement.Models;

namespace SmartHostelManagement.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LeaveController : ControllerBase
    {
        private readonly HostelContext _context;

        public LeaveController(HostelContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetLeaves()
        {
            return Ok(_context.Leaves.ToList());
        }

        [HttpPost]
        public IActionResult ApplyLeave(LeaveRequest leave)
        {
            leave.Status = "Pending";

            _context.Leaves.Add(leave);
            _context.SaveChanges();

            return Ok(leave);
        }
    }
}
