import "server-only";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let prismaInstance: any = null;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const createMockPrisma = (): any => {
  const handler: ProxyHandler<object> = {
    get: (_target, prop) => {
      if (prop === "$transaction") {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (fn: any) => fn(createMockPrisma());
      }
      // Return a proxy for model methods
      return new Proxy(
        {},
        {
          get: () => async () => null,
        }
      );
    },
  };
  return new Proxy({}, handler);
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const getPrismaClient = (): any => {
  if (prismaInstance) return prismaInstance;
  
  try {
    // Dynamic import to avoid build-time errors
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaClient } = require("@prisma/client");
    prismaInstance = new PrismaClient({
      log: ["error", "warn"],
    });
    return prismaInstance;
  } catch {
    // Durante build sin Prisma generado, retornar un mock
    console.warn("Prisma client not available, using mock");
    return createMockPrisma();
  }
};

export const prisma = getPrismaClient();
