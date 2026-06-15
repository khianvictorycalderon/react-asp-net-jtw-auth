using Microsoft.AspNetCore.Mvc;
using backend.Extensions;
using backend.Models;

namespace backend.Controllers;

[ApiController]
[Route("api")]
public class AuthController : ControllerBase
{
    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest req)
    {
        if (req.Username != "test" || req.Password != "test")
            return Unauthorized();

        var token = JwtExtensions.GenerateToken(req.Username);

        return Ok(new AuthResponse(token));
    }

    [HttpGet("me")]
    [Microsoft.AspNetCore.Authorization.Authorize]
    public IActionResult Me()
    {
        return Ok(new
        {
            isAuthenticated = true,
            user = User.Identity?.Name
        });
    }
}