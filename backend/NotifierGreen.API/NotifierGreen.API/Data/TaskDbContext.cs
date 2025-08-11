using Microsoft.EntityFrameworkCore;
using NotifierGreen.API.Models;
using System.Collections.Generic;

namespace NotifierGreen.API.Data
{
    public class TaskDbContext : DbContext
    {
        public DbSet<TaskItem> Tasks { get; set; }
        public DbSet<TaskRecipient> Recipients { get; set; }

        public TaskDbContext(DbContextOptions<TaskDbContext> options) : base(options) { }
    }
}
