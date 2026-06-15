using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api")]
public class DataController : ControllerBase
{
    [HttpGet("data")]
    [Authorize]
    public IActionResult GetData()
    {
        return Ok(new
        {
            message = "Protected data 🔐 works!"
        });
    }
}