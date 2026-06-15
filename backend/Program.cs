using backend.Extensions;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// 👇 all setup moved to extensions
builder.Services.AddJwtAuthentication(builder.Configuration);
builder.Services.AddCorsPolicy();

var app = builder.Build();

app.UseCors("AllowAll");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();