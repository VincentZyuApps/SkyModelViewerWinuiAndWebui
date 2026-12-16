using SkyModel.Core.Icons;

namespace SkyModel.Viewer.Tests;

public sealed class SkyHashTests
{
    [Theory]
    [InlineData("UiOutfitBodyClassicDress", 3699852091u)]
    [InlineData("UiOutfitMaskAP10QuestGiver", 3164486327u)]
    [InlineData("UiOutfitPropReskinDundun", 1497589615u)]
    public void MatchesWebUiFnv1aVectors(string value, uint expected)
    {
        Assert.Equal(expected, SkyHash.Fnv1a32(value));
    }
}
