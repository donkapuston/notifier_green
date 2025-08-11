using System.ComponentModel.DataAnnotations;

namespace NotifierGreen.API.Models
{
    public class TaskItem
    {        
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public int Recurrence { get; set; } // 0 = Нет, 1 = Ежемесячно, 2 = Ежегодно
    }
}
