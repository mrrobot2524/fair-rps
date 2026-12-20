var builder = WebApplication.CreateBuilder(args);

string port = Environment.GetEnvironmentVariable("PORT") ?? "5000";
builder.WebHost.UseUrls($"http://0.0.0.0:{port}");

var app = builder.Build();

app.MapGet("/api/health", () => "ok");

app.MapGet("/api/moves/default", () => new[] {"Камень", "Бумага", "Ножница"});

app.Run();