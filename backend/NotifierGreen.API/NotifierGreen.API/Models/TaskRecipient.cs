using System.ComponentModel.DataAnnotations;

namespace NotifierGreen.API.Models
{
    public class TaskRecipient
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string Email { get; set; } = string.Empty;
    }
}
