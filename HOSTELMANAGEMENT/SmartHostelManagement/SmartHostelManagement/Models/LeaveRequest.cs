using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartHostelManagement.Models
{
    public class LeaveRequest
    {
        public int Id { get; set; }

        public string StudentName { get; set; }

        public DateTime FromDate { get; set; }

        public DateTime ToDate { get; set; }

        public string Reason { get; set; }

        public string Status { get; set; } // Pending / Approved / Rejected
    }
}
