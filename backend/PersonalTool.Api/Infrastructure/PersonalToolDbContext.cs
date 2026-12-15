using Microsoft.EntityFrameworkCore;

namespace PersonalTool.Api.Infrastructure;

internal sealed class PersonalToolDbContext(DbContextOptions<PersonalToolDbContext> options)
    : DbContext(options);
