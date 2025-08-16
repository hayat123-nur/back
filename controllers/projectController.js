
const service = require("../services/projectService");

const getAll = (req, res) => res.json(service.getAll());

const getById = (req, res) => {
  const project = service.getById(req.params.id);
  return project
    ? res.json(project)
    : res.status(404).json({ error: "NOT FOUND" });
};

const create = (req, res) => res.status(201).json(service.create(req.body));

const update = (req, res) => {
  const updated = service.update(req.params.id, req.body);
  return updated
    ? res.json(updated)
    : res.status(404).json({ error: "NOT FOUND" });
};

const remove = (req, res) => {
  return service.remove(req.params.id)
    ? res.status(204).end()
    : res.status(404).json({ error: "NOT FOUND" });
};

module.exports = { getAll, getById, create, update, remove };
