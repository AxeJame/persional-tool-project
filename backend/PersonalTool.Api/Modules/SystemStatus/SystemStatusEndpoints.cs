using PersonalTool.Api.Infrastructure;

namespace PersonalTool.Api.Modules.SystemStatus;

internal static class SystemStatusEndpoints
{
    public static void MapSystemStatus(this RouteGroupBuilder api)
    {
        api.MapGet("/system/status", GetStatusAsync);
    }

    private static async Task<IResult> GetStatusAsync(
        IConfiguration configuration,
        PersonalToolDbContext database,
        HttpContext context,
        CancellationToken cancellationToken)
    {
        context.Response.Headers.CacheControl = "no-store";

        if (string.IsNullOrWhiteSpace(configuration.GetConnectionString("MySql")))
        {
            return TypedResults.Json(
                new { database = "not-configured" },
                statusCode: StatusCodes.Status503ServiceUnavailable);
        }

        if (await database.Database.CanConnectAsync(cancellationToken))
        {
            return TypedResults.Ok(new { database = "connected" });
        }

        return TypedResults.Json(
            new { database = "unavailable" },
            statusCode: StatusCodes.Status503ServiceUnavailable);
    }
}
