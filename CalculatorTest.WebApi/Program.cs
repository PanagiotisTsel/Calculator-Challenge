using CalculatorTest.Repository;
using CalculatorTest.WebApi.DTOs;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<ISimpleCalculator, SimpleCalculator>();
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();
app.UseCors();

app.MapPost("/api/calculator/add", (CalculatorRequest request, ISimpleCalculator calculator) =>
{
    var result = calculator.Add(request.start, request.amount);
    return Results.Ok(new CalculatorResponse { result = result });
});
app.MapPost("/api/calculator/subtract", (CalculatorRequest request, ISimpleCalculator calculator) =>
{
    var result = calculator.Subtract(request.start, request.amount);
    return Results.Ok(new CalculatorResponse { result = result });
});
app.MapGet("/", () => "Calculator API is running");
app.Run();
