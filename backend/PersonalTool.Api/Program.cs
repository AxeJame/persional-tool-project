using Microsoft.EntityFrameworkCore;
using PersonalTool.Api.Infrastructure;
using PersonalTool.Api.Modules.SystemStatus;

var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("MySql");

builder.Services.AddDbContext<PersonalToolDbContext>(options =>
{
    if (!string.IsNullOrWhiteSpace(connectionString))
    {
        options.UseMySQL(connectionString);
    }
});

var app = builder.Build();

if (Directory.Exists(app.Environment.WebRootPath))
{
    app.UseDefaultFiles();
    app.UseStaticFiles();
}

var api = app.MapGroup("/api");
api.MapSystemStatus();

app.Run();
