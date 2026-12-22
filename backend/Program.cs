using FairRps.Api.Game;

var builder = WebApplication.CreateBuilder(args);

string port = Environment.GetEnvironmentVariable("PORT") ?? "5000";
builder.WebHost.UseUrls($"http://0.0.0.0:{port}");

builder.Services.AddSingleton<RoundStore>();

var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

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

app.MapPost("/api/rounds", (string[] moves, RoundStore store) =>
{
    string? error = Rules.Validate(moves);
    if(error is not null)
        return Results.BadRequest(new {error});

    var (id, round) = store.Create(moves);
    return Results.Ok(new {roundId = id, hmac = round.Hmac});
});

app.MapPost("/api/rounds/{id}/move", (string id, MoveRequest request, RoundStore store) =>
{
    Round? round = store.Take(id);

    if(round is null)
        return Results.NotFound(new {error = "Раунд не найден или уже сыграл."});
    
    if(request.MoveIndex < 0 || request.MoveIndex >= round.Moves.Length)
        return Results.BadRequest(new {error = "Такого хода нет."});

    Outcome outcome = Rules.Judge(round.Moves.Length, request.MoveIndex, round.ComputerIndex);

    return Results.Ok(new
    {
        playerMove = round.Moves[request.MoveIndex],
        computerMove = round.Moves[round.ComputerIndex],
        result = outcome.ToString(),
        key = Convert.ToHexStringLower(round.Key),
        hmac = round.Hmac
    });
});

app.Map("/api/{**rest}", () => Results.NotFound(new { error = "Нет такого адреса API." }));

app.MapFallbackToFile("index.html");

app.Run();

public record MoveRequest(int MoveIndex);