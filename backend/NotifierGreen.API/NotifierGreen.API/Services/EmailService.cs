using MimeKit;
using MailKit.Net.Smtp;
using MailKit.Security;

namespace NotifierGreen.API.Services
{
    public class EmailService
    {
        public async Task SendEmailAsync(string to, string subject, string body)
        {
            var message = new MimeMessage();
            message.From.Add(MailboxAddress.Parse("alexuslord2013@mail.ru"));
            message.To.Add(MailboxAddress.Parse(to));
            message.Subject = subject;
            message.Body = new TextPart("plain") { Text = body };

            using var client = new SmtpClient();
            await client.ConnectAsync("smtp.mail.ru", 465, SecureSocketOptions.SslOnConnect); 
            await client.AuthenticateAsync("alexuslord2013@mail.ru", "iXqlHTa5ImsafR45ZGgX");
            await client.SendAsync(message);
            await client.DisconnectAsync(true);
        }

        public async Task SendTestEmailAsync(string to, string subject, string body)
        {            
            await SendEmailAsync(to, subject, body);
        }
    }
}
