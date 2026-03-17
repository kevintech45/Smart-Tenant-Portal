namespace SmartHostelManagement.Models
{
    public class Visitor
    {
        public int Id { get; set; }

        public string VisitorName { get; set; }

        public string Relation { get; set; }

        public string StudentName { get; set; }

        public string Purpose { get; set; }

        public DateTime VisitDate { get; set; }
    }
}