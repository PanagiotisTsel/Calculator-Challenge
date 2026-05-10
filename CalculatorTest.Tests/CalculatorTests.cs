using CalculatorTest.Repository;
using Xunit;

namespace CalculatorTest.Tests;

public class CalculatorTests
{
    [Theory]
    [InlineData(0, 5, 5)]
    [InlineData(10, 0, 10)]
    [InlineData(10, -3, 7)]
    [InlineData(-10, 3, -7)]
    
    public void Add_ReturnsExpectedResult(int start, int amount, int expected)
    {
        ISimpleCalculator calculator = new SimpleCalculator();

        var result = calculator.Add(start, amount);

        Assert.Equal(expected, result);
    }

    [Theory]
    [InlineData(0, 5, -5)]
    [InlineData(10, 0, 10)]
    [InlineData(10, -3, 13)]
    [InlineData(-10, 3, -13)]
    public void Subtract_ReturnsExpectedResult(int start, int amount, int expected)
    {
        ISimpleCalculator calculator = new SimpleCalculator();

        var result = calculator.Subtract(start, amount);

        Assert.Equal(expected, result);
    }
}

