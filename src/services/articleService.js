
const { PrismaClient } = require("@prisma/client")
const prisma = new PrismaClient()

exports.getAllPublished = () => {
  return prisma.article.findMany({
    where: { published: true }
  })
}

exports.createArticle = (data) => {
  return prisma.article.create({ data })
}

exports.updateArticle = (id, data) => {
  return prisma.article.update({
    where: { id: Number(id) },
    data
  })
}

exports.deleteArticle = (id) => {
  return prisma.article.delete({
    where: { id: Number(id) }
  })
}

exports.publishArticle = (id) => {
  return prisma.article.update({
    where: { id: Number(id) },
    data: { published: true }
  })
}

exports.searchArticle = (title) => {
  return prisma.article.findMany({
    where: {
      title: { contains: title }
    }
  })
}
