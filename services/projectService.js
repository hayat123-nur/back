
const projects = require("../data/projects");
let nextId = 1;

const getAll = () => projects;

const getById = (id) => projects.find((p) => p.id === Number(id));

const create = ({ name, description, status }) => {
  const newProject = { id: nextId++, name, description, status };
  projects.push(newProject);
  return newProject;
};

const update = (id, { name, description, status }) => {
  const project = getById(id);
  if (!project) return null;
  project.name = name;
  project.description = description;
  project.status = status;
  return project;
};

const remove = (id) => {
  const index = projects.findIndex((p) => p.id === Number(id));
  if (index === -1) return false;
  projects.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };
