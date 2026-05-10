# CalculatorTest.WebApi quick test

Run:

```bash
dotnet run --project CalculatorTest.WebApi/CalculatorTest.WebApi.csproj -- --urls http://localhost:5055
```

Test Add:

```bash
curl -s -X POST http://localhost:5055/api/calculator/add \
  -H 'Content-Type: application/json' \
  -d '{"start":10,"amount":5}'
```

Test Subtract:

```bash
curl -s -X POST http://localhost:5055/api/calculator/subtract \
  -H 'Content-Type: application/json' \
  -d '{"start":10,"amount":5}'
```

