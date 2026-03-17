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
    public class FeesController : ControllerBase
    {
        private readonly HostelContext _context;

        public FeesController(HostelContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetFees()
        {
            return Ok(_context.Fees.ToList());
        }

        [HttpPost]
        public IActionResult AddFees(Fees fees)
        {
            _context.Fees.Add(fees);
            _context.SaveChanges();
            return Ok(fees);
        }

    }


}
