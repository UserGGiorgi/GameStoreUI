namespace GameStoreApi.Middleware
{
    public class LocalizationMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly IList<string> _supportedCultures = new[] { "en", "ka", "fr" };

        public LocalizationMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            var culture = context.Request.Headers["Accept-Language"].FirstOrDefault() ?? "en";

            if (!_supportedCultures.Contains(culture))
            {
                culture = "en";
            }

            context.Items["Culture"] = culture;
            await _next(context);
        }
    }

    public static class LocalizationMiddlewareExtensions
    {
        public static IApplicationBuilder UseLocalization(this IApplicationBuilder builder)
        {
            return builder.UseMiddleware<LocalizationMiddleware>();
        }
    }
}
