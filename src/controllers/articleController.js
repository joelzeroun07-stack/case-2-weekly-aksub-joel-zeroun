
const service = require("../services/articleService")

exports.getAll = async (req, res) => {
  const data = await service.getAllPublished()
  res.json(data)
}

exports.create = async (req, res) => {

  const thumbnail = req.file ? `/uploads/${req.file.filename}` : ""

  const article = await service.createArticle({
    title: req.body.title,
    content: req.body.content,
    author: req.body.author,
    thumbnail
  })

  res.json(article)
}

exports.update = async (req, res) => {

  const thumbnail = req.file ? `/uploads/${req.file.filename}` : undefined

  const data = {
    title: req.body.title,
    content: req.body.content,
    author: req.body.author
  }

  if (thumbnail) data.thumbnail = thumbnail

  const article = await service.updateArticle(req.params.id, data)

  res.json(article)
}

exports.delete = async (req, res) => {
  await service.deleteArticle(req.params.id)
  res.json({ message: "Deleted" })
}

exports.publish = async (req, res) => {
  const article = await service.publishArticle(req.params.id)
  res.json(article)
}

exports.search = async (req, res) => {
  const result = await service.searchArticle(req.query.title)
  res.json(result)
}
