using Microsoft.EntityFrameworkCore;
using NotifierGreen.API.Data;
using NotifierGreen.API.Models;

namespace NotifierGreen.API.Services
{
    public class TaskReminderService : BackgroundService
    {
        private readonly IServiceScopeFactory _scopeFactory;
        private readonly EmailService _emailService;

        public TaskReminderService(IServiceScopeFactory scopeFactory, EmailService emailService)
        {
            _scopeFactory = scopeFactory;
            _emailService = emailService;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                using (var scope = _scopeFactory.CreateScope())
                {
                    var dbContext = scope.ServiceProvider.GetRequiredService<TaskDbContext>();
                    var tasks = await dbContext.Tasks.ToListAsync(stoppingToken);
                    var recipients = await dbContext.Recipients.ToListAsync(stoppingToken);

                    foreach (var task in tasks)
                    {
                        if (ShouldSendReminder(task))
                        {
                            foreach (var recipient in recipients)
                            {
                                await _emailService.SendEmailAsync(
                                    recipient.Email,
                                    $"Reminder: {task.Title}",
                                    $"Task: {task.Title}\nDescription: {task.Description}\nStart: {task.StartDate}"
                                );
                            }
                        }
                    }
                }

                await Task.Delay(TimeSpan.FromMinutes(1), stoppingToken); 
            }
        }

        private bool ShouldSendReminder(TaskItem task)
        {
            var now = DateTime.UtcNow;
            
            if (task.Recurrence == 0)
            {
                return task.StartDate <= now;
            }
            else if (task.Recurrence == 1)
            {
                return task.StartDate.Day == now.Day &&
                       task.StartDate.Hour == now.Hour &&
                       task.StartDate.Minute == now.Minute;
            }
            else if (task.Recurrence == 2)
            {
                return task.StartDate.Day == now.Day &&
                       task.StartDate.Month == now.Month &&
                       task.StartDate.Hour == now.Hour &&
                       task.StartDate.Minute == now.Minute;
            }

            return false;
        }
    }

}
