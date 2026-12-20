
using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;

namespace FairRps.Api.Game;

public record Round(string[] Moves, int ComputerIndex, byte[] Key, string Hmac, DateTime CreatedAt);

public class RoundStore
{
    private static readonly TimeSpan Lifetime = TimeSpan.FromMinutes(30);
    private readonly ConcurrentDictionary<string, Round> _rounds = new();

    public (string Id, Round Round) Create(string[] moves)
    {
        RemoveExpired();

        int computerIndex = RandomNumberGenerator.GetInt32(moves.Length);
        byte[] key = RandomNumberGenerator.GetBytes(32);
        string hmac = ComputeHmac(key, moves[computerIndex]);

        var round = new Round(moves, computerIndex, key, hmac, DateTime.UtcNow);
        string id = Guid.NewGuid().ToString("N");
        _rounds[id] = round;
        return (id, round);
    }

    public Round? Take(string id)
    {
        return _rounds.TryRemove(id, out Round? round) ? round : null;
    }

    public static string ComputeHmac(byte[] key, string message)
    {
        byte[] hash = HMACSHA256.HashData(key, Encoding.UTF8.GetBytes(message));
        return Convert.ToHexStringLower(hash);
    }

    private void RemoveExpired()
    {
        DateTime limit = DateTime.UtcNow - Lifetime;
        foreach(var pair in _rounds)
            if(pair.Value.CreatedAt < limit)
                _rounds.TryRemove(pair.Key, out _);
    }
}