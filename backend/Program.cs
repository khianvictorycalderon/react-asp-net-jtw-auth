using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// 🔐 Secret key (FOR LEARNING ONLY)
var key = Encoding.UTF8.GetBytes("THIS_IS_A_SUPER_SECRET_KEY_12345");

// CORS (allow React)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// JWT Auth
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(key),
        ValidateLifetime = true
    };
});

builder.Services.AddAuthorization();

var app = builder.Build();

app.UseCors("AllowAll");

app.UseAuthentication();
app.UseAuthorization();


// ==========================
// 🔓 LOGIN (GET TOKEN)
// ==========================
app.MapPost("/api/login", (LoginRequest req) =>
{
    // VERY SIMPLE FAKE AUTH (replace later with DB)
    if (req.Username != "test" || req.Password != "test")
    {
        return Results.Unauthorized();
    }

    var tokenHandler = new JwtSecurityTokenHandler();

    var tokenDescriptor = new SecurityTokenDescriptor
    {
        Subject = new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Name, req.Username),
            new Claim(ClaimTypes.Role, "User")
        }),
        Expires = DateTime.UtcNow.AddHours(1),
        SigningCredentials = new SigningCredentials(
            new SymmetricSecurityKey(key),
            SecurityAlgorithms.HmacSha256Signature)
    };

    var token = tokenHandler.CreateToken(tokenDescriptor);
    var jwt = tokenHandler.WriteToken(token);

    return Results.Ok(new { token = jwt });
});


// ==========================
// 🔐 PROTECTED ROUTE
// ==========================
app.MapGet("/api/me", (HttpContext ctx) =>
{
    return Results.Ok(new
    {
        isAuthenticated = true,
        user = ctx.User.Identity?.Name
    });
})
.RequireAuthorization();


// ==========================
// 🔐 PROTECTED DATA
// ==========================
app.MapGet("/api/data", () =>
{
    return Results.Ok(new
    {
        message = "This is protected data 🔐"
    });
})
.RequireAuthorization();


app.Run();


// ==========================
// DTO
// ==========================
record LoginRequest(string Username, string Password);