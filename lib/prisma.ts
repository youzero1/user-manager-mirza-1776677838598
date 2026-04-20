import { PrismaClient } from '@prisma/client';

declare global {
  var prismaInstance: PrismaClient | undefined;
}

export function getPrismaClient(): PrismaClient {
  if (!global.prismaInstance) {
    global.prismaInstance = new PrismaClient();
  }
  return global.prismaInstance;
}
