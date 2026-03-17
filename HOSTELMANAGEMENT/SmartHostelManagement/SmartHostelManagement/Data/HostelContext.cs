using Microsoft.EntityFrameworkCore;
using SmartHostelManagement.Models;

namespace SmartHostelManagement.Data
{
    public class HostelContext : DbContext
    {
        public HostelContext(DbContextOptions<HostelContext> options) : base(options)
        {
        }

        public DbSet<Student> Students { get; set; }

        public DbSet<Room> Rooms { get; set; }
        public DbSet<Complaint> Complaints { get; set; }
        public DbSet<Visitor> Visitors { get; set; }
        public DbSet<Fees> Fees { get; set; }

        public DbSet<CanteenMenu> CanteenMenus { get; set; }

        public DbSet<LeaveRequest> Leaves { get; set; }

        public DbSet<Notice> Notices { get; set; }

        public DbSet<Courier> Couriers { get; set; }
    }
}