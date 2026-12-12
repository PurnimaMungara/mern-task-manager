import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import app from '../src/app.js';

let mongo;
before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});
after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

test('creates and lists a task', async () => {
  const created = await request(app).post('/api/tasks').send({ title: 'Test task', priority: 'High' });
  assert.equal(created.status, 201);
  assert.equal(created.body.data.title, 'Test task');
  const listed = await request(app).get('/api/tasks');
  assert.equal(listed.status, 200);
  assert.equal(listed.body.count, 1);
});

test('rejects an empty/short title', async () => {
  const response = await request(app).post('/api/tasks').send({ title: ' ' });
  assert.equal(response.status, 400);
});

test('updates, toggles and deletes a task', async () => {
  const created = await request(app).post('/api/tasks').send({ title: 'Workflow task' });
  const id = created.body.data._id;
  const updated = await request(app).put(`/api/tasks/${id}`).send({ title: 'Updated workflow' });
  assert.equal(updated.body.data.title, 'Updated workflow');
  const toggled = await request(app).patch(`/api/tasks/${id}/toggle`);
  assert.equal(toggled.body.data.status, 'Completed');
  const deleted = await request(app).delete(`/api/tasks/${id}`);
  assert.equal(deleted.status, 200);
});

test('returns 400 for malformed task ID', async () => {
  const response = await request(app).get('/api/tasks/not-an-id');
  assert.equal(response.status, 400);
});
