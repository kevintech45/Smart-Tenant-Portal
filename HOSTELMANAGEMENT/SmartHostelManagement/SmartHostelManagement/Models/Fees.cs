using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartHostelManagement.Models
{
    public class Fees
    {
        public int Id { get; set; }

        public string StudentName { get; set; }

        public double Amount { get; set; }

        public DateTime PaymentDate { get; set; }

        public string Status { get; set; } // Paid / Pending
    }
}