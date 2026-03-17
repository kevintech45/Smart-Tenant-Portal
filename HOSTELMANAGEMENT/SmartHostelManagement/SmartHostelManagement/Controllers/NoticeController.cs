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
    public class NoticeController : ControllerBase
    {
        private readonly HostelContext _context;

        public NoticeController(HostelContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetNotices()
        {
            return Ok(_context.Notices.OrderByDescending(n => n.Date).ToList());
        }

        [HttpPost]
        public IActionResult AddNotice(Notice notice)
        {
            notice.Date = DateTime.Now;

            _context.Notices.Add(notice);
            _context.SaveChanges();

            return Ok(notice);
        }
    }
}