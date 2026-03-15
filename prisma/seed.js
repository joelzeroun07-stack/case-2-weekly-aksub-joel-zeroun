
const { PrismaClient } = require("@prisma/client")
const prisma = new PrismaClient()

async function main() {

  await prisma.article.createMany({
    data: [
      {
        title: "AI berkembang pesat",
        content: "Teknologi AI semakin berkembang",
        author: "John Doe",
        thumbnail: "/uploads/ai.jpg",
        published: true
      },
      {
        title: "Ekonomi global 2026",
        content: "Ekonomi dunia berubah",
        author: "Jane Smith",
        thumbnail: "/uploads/economy.jpg",
        published: false
      },
      {
        title: "Startup Indonesia",
        content: "Startup lokal meningkat",
        author: "Budi",
        thumbnail: "/uploads/startup.jpg",
        published: true
      },
      {
        title: "Teknologi Quantum",
        content: "Quantum computing masa depan",
        author: "Andi",
        thumbnail: "/uploads/quantum.jpg",
        published: false
      },
      {
        title: "Cyber Security",
        content: "Ancaman cyber meningkat",
        author: "Kevin",
        thumbnail: "/uploads/security.jpg",
        published: true
      }
    ]
  })

  console.log("Seed completed")
}

main()
