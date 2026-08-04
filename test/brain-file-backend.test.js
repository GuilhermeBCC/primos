"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { EventEmitter } = require("node:events");
const test = require("node:test");

const { api } = require("../brain.js");

function callApi(method, pathname) {
  const req = new EventEmitter();
  req.method = method;
  req.url = pathname;
  req.headers = { host: "localhost" };
  const response = { status: null, headers: null, body: "" };
  const res = {
    writeHead(status, headers) {
      response.status = status;
      response.headers = headers;
    },
    write(chunk) {
      response.body += chunk;
    },
    end(chunk = "") {
      response.body += chunk;
    },
  };
  const handled = api(req, res, new URL(pathname, "http://localhost"));
  return { handled, response };
}

test("backend inicia sem qualquer artefato brain.db", () => {
  const dataDir = path.resolve(__dirname, "..", "obsidian", "data");
  const artifacts = fs
    .readdirSync(dataDir)
    .filter((name) => name === "brain.db" || name.startsWith("brain.db."));
  assert.deepEqual(artifacts, []);
});

test("status declara arquivos como armazenamento e migracao do grafo pendente", () => {
  const { handled, response } = callApi("GET", "/api/brain/status");
  assert.equal(handled, true);
  assert.equal(response.status, 200);
  const body = JSON.parse(response.body);
  assert.equal(body.storage, "project-files");
  assert.equal(body.database, "removed");
  assert.equal(body.graph, "migration-pending");
});

test("grafo falha explicitamente enquanto a tarefa do frontend esta pendente", () => {
  const { response } = callApi("GET", "/api/brain/graph");
  assert.equal(response.status, 503);
  const body = JSON.parse(response.body);
  assert.equal(body.error, "BRAIN_FILE_MIGRATION_PENDING");
  assert.match(body.migration_task, /frontend_brain_files\/TAREFA\.md$/);
});

test("API mutavel de claims permanece removida", () => {
  const { response } = callApi("POST", "/api/brain/claims");
  assert.equal(response.status, 410);
  assert.equal(JSON.parse(response.body).error, "DATABASE_WRITE_API_REMOVED");
});

test("rotas documentais continuam lendo arquivos do projeto", () => {
  const { response } = callApi("GET", "/api/brain/system-docs/REGISTRY.md");
  assert.equal(response.status, 200);
  const body = JSON.parse(response.body);
  assert.equal(body.path, "REGISTRY.md");
  assert.match(body.content, /C-046/);
});

