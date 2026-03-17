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
    public class CanteenController : ControllerBase
    {
        private readonly HostelContext _context;

        public CanteenController(HostelContext context)
        {
            _context = context;
        }

        [HttpGet("{day}")]
        public IActionResult GetMenu(string day)
        {
            var menu = _context.CanteenMenus
                .FirstOrDefault(m => m.Day.ToLower() == day.ToLower());

            return Ok(menu);
        }

        [HttpPost]
        public IActionResult AddMenu(CanteenMenu menu)
        {
            _context.CanteenMenus.Add(menu);
            _context.SaveChanges();

            return Ok(menu);
        }
    }
}