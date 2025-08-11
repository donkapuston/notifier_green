using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using NotifierGreen.API.Data;
using NotifierGreen.API.Models;

namespace NotifierGreen.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RecipientsController : ControllerBase
    {
        private readonly TaskDbContext _db;

        public RecipientsController(TaskDbContext db) => _db = db;

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var recipients = await _db.Recipients.ToListAsync();
            return Ok(recipients);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] TaskRecipient recipient)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            recipient.Id = Guid.NewGuid().ToString();
            _db.Recipients.Add(recipient);
            await _db.SaveChangesAsync();
            return Ok(recipient);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            var recipient = await _db.Recipients.FirstOrDefaultAsync(r => r.Id == id);
            if (recipient == null) return NotFound();

            _db.Recipients.Remove(recipient);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
