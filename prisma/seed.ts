import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "kyawsoe@gmail.com" },
    update: {},
    create: { email: "kyawsoe@gmail.com", name: "Kyaw Soe" },
  });
  console.log("Seeded user.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
