using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartHostelManagement.Models
{
    public class CanteenMenu
    {
        public int Id { get; set; }

        public string Day { get; set; }

        public string Breakfast { get; set; }

        public string Lunch { get; set; }

        public string Dinner { get; set; }
    }
}