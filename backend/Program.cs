using BeachSportsApi.Data;
using BeachSportsApi.Models;
using BeachSportsApi.Endpoints;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// DbContext configuration (SQLite)
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection") 
    ?? "Data Source=beachsports.db";

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(connectionString));

// Identity configuration
builder.Services.AddAuthorization();
builder.Services.AddIdentityApiEndpoints<AppUser>()
    .AddEntityFrameworkStores<AppDbContext>();

builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

// Use Authentication and Authorization
app.UseAuthentication();
app.UseAuthorization();

// Expose Identity Auth endpoints (login, register, etc)
app.MapGroup("/api/auth").MapIdentityApi<AppUser>();

// Map custom business logic endpoints
app.MapGroupsEndpoints();
app.MapMatchesEndpoints();
app.MapAdminEndpoints();
app.MapSportsEndpoints();

// Basic Root Endpoint
app.MapGet("/", () => "Welcome to BeachSports API. Use /api/auth/register to create an account.");

app.Run();
