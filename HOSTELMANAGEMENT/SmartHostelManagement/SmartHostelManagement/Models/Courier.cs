using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartHostelManagement.Models
{
    public class Courier
    {
        public int Id { get; set; }

        public string StudentName { get; set; }

        public string CourierCompany { get; set; }

        public DateTime ReceivedDate { get; set; }

        public string Status { get; set; } // Received / Delivered
    }
}