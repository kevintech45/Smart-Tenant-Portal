using Microsoft.AspNetCore.Mvc;
using SmartHostelManagement.Data;
using SmartHostelManagement.Models;

namespace SmartHostelManagement.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RoomController : ControllerBase
    {
        private readonly HostelContext _context;

        public RoomController(HostelContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetRooms()
        {
            return Ok(_context.Rooms.ToList());
        }

        [HttpPost]
        public IActionResult AddRoom(Room room)
        {
            _context.Rooms.Add(room);
            _context.SaveChanges();
            return Ok(room);
        }
    }
}