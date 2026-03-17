namespace SmartHostelManagement.Models
{
    public class Room
    {
        public int Id { get; set; }

        public int RoomNumber { get; set; }

        public int Capacity { get; set; }

        public bool IsOccupied { get; set; }
    }
}