using Microsoft.EntityFrameworkCore;
using SmartHostelManagement.Data;

var builder = WebApplication.CreateBuilder(args);

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<HostelContext>(options =>
    options.UseSqlite("Data Source=hostel.db"));

var app = builder.Build();


// Swagger
app.UseSwagger();
app.UseSwaggerUI();


// HTTPS
app.UseHttpsRedirection();


// ✅ CORS MUST BE HERE
app.UseCors("AllowAngularApp");


// Authorization
app.UseAuthorization();

app.MapControllers();


// Database creation
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<HostelContext>();
    db.Database.EnsureCreated();
}

app.Run();