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
    public class CourierController : ControllerBase
    {
        private readonly HostelContext _context;

        public CourierController(HostelContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetCourier()
        {
            return Ok(_context.Couriers.ToList());
        }

        [HttpPost]
        public IActionResult AddCourier(Courier courier)
        {
            courier.ReceivedDate = DateTime.Now;

            _context.Couriers.Add(courier);
            _context.SaveChanges();

            return Ok(courier);
        }
    }
}