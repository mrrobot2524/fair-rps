using FairRps.Api.Game;

var builder = WebApplication.CreateBuilder(args);

string port = Environment.GetEnvironmentVariable("PORT") ?? "5000";
builder.WebHost.UseUrls($"http://0.0.0.0:{port}");

var app = builder.Build();

app.MapGet("/api/health", () => "ok");

app.MapGet("/api/moves/default", () => new[] {"Камень", "Бумага", "Ножницы"});

app.MapPost("/api/rules", (string[] moves) =>
{
    string? error = Rules.Validate(moves);
    if(error is not null)
        return Results.BadRequest(new {error});

    var table = moves.Select((move, i) => new
    {
        move,
        beats = Rules.Beats(moves, i),
        losesTo = Rules.LosesTo(moves, i)
    });

    return Results.Ok(table);
});

app.Run();