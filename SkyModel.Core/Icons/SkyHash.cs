using System.Text;

namespace SkyModel.Core.Icons;

public static class SkyHash
{
    public static uint Fnv1a32(string value)
    {
        var hash = 2166136261u;
        foreach (var valueByte in Encoding.UTF8.GetBytes(value))
        {
            hash ^= valueByte;
            hash *= 16777619u;
        }

        return hash;
    }
}
