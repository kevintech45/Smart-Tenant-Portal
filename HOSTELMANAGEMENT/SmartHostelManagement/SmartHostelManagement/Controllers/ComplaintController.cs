using Microsoft.AspNetCore.Mvc;
using SmartHostelManagement.Data;
using SmartHostelManagement.Models;

[ApiController]
[Route("api/[controller]")]
public class ComplaintController : ControllerBase
{
    private readonly HostelContext _context;

    public ComplaintController(HostelContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetComplaints()
    {
        return Ok(_context.Complaints.ToList());
    }

    [HttpPost]
    public IActionResult AddComplaint(Complaint complaint)
    {
        _context.Complaints.Add(complaint);
        _context.SaveChanges();
        return Ok(complaint);
    }
}