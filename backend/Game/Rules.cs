namespace FairRps.Api.Game;

public enum Outcome
{
    Draw,
    Win,
    Lose
}

public static class Rules
{
    public static string? Validate(IReadOnlyList<string>? moves)
    {
        if(moves is null || moves.Count < 3)
            return "Нужно минимум 3 хода.";
        
        if(moves.Count % 2 == 0)
            return "Количество ходов должно быть нечетным.";
        
        if(moves.Any(string.IsNullOrWhiteSpace))
            return "Название хода не может быть пустым.";

        var unique = moves.Select(m => m.Trim(). ToLowerInvariant()). Distinct().Count();
        if(unique != moves.Count)
            return "Название ходов не должны повторяться.";

        return null;
    }

    public static Outcome Judge(int count, int player, int opponent)
    {
        int d = (player - opponent + count) % count;

        if(d == 0)
            return Outcome.Draw;

        return d <= count / 2 ? Outcome.Win : Outcome.Lose;
    }

    public static List<string> Beats(IReadOnlyList<string> moves, int index)
    {
        var result = new List<string>();
        for(int i = 0; i < moves.Count; i++)
            if(Judge(moves.Count, index, i) == Outcome.Win)
                result.Add(moves[i]);
        return result;
    }

    public static List<string> LosesTo(IReadOnlyList<string> moves, int index)
    {
        var result = new List<string>();
        for(int i = 0; i < moves.Count; i++)
            if(Judge(moves.Count, index, i) == Outcome.Lose)
                result.Add(moves[i]);
        return result;
    }
}