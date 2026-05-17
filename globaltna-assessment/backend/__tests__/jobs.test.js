const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const JobRequest = require('../src/models/JobRequest');

const MONGO_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/globaltna_test';

beforeAll(async () => {
  await mongoose.connect(MONGO_URI);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

beforeEach(async () => {
  await JobRequest.deleteMany({});
});

describe('GET /api/jobs', () => {
  it('returns an empty array when no jobs exist', async () => {
    const res = await request(app).get('/api/jobs');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('returns all jobs', async () => {
    await JobRequest.create([
      { title: 'Fix tap', description: 'Leaking tap', category: 'Plumbing', location: 'Glasgow' },
      { title: 'Paint wall', description: 'Needs painting', category: 'Painting', location: 'Edinburgh' },
    ]);
    const res = await request(app).get('/api/jobs');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });

  it('filters by category', async () => {
    await JobRequest.create([
      { title: 'Fix tap', description: 'Leaking tap', category: 'Plumbing', location: 'Glasgow' },
      { title: 'Paint wall', description: 'Needs painting', category: 'Painting', location: 'Edinburgh' },
    ]);
    const res = await request(app).get('/api/jobs?category=Plumbing');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].category).toBe('Plumbing');
  });

  it('filters by status', async () => {
    await JobRequest.create([
      { title: 'Job A', description: 'Desc A', status: 'Open' },
      { title: 'Job B', description: 'Desc B', status: 'Closed' },
    ]);
    const res = await request(app).get('/api/jobs?status=Open');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].status).toBe('Open');
  });
});

describe('POST /api/jobs', () => {
  it('creates a new job with valid data', async () => {
    const payload = {
      title: 'New plumbing job',
      description: 'Fix the boiler',
      category: 'Plumbing',
      location: 'Glasgow',
      contactName: 'John',
      contactEmail: 'john@example.com',
    };
    const res = await request(app).post('/api/jobs').send(payload);
    expect(res.status).toBe(201);
    expect(res.body.title).toBe(payload.title);
    expect(res.body.status).toBe('Open');
  });

  it('returns 400 when title is missing', async () => {
    const res = await request(app)
      .post('/api/jobs')
      .send({ description: 'No title here' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('returns 400 for invalid email', async () => {
    const res = await request(app).post('/api/jobs').send({
      title: 'Test job',
      description: 'Some description',
      contactEmail: 'not-an-email',
    });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/jobs/:id', () => {
  it('returns a job by id', async () => {
    const job = await JobRequest.create({ title: 'Find me', description: 'Here I am' });
    const res = await request(app).get(`/api/jobs/${job._id}`);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Find me');
  });

  it('returns 404 for unknown id', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).get(`/api/jobs/${fakeId}`);
    expect(res.status).toBe(404);
  });
});

describe('PATCH /api/jobs/:id', () => {
  it('updates the status', async () => {
    const job = await JobRequest.create({ title: 'Patch me', description: 'Please' });
    const res = await request(app)
      .patch(`/api/jobs/${job._id}`)
      .send({ status: 'In Progress' });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('In Progress');
  });

  it('returns 400 for invalid status', async () => {
    const job = await JobRequest.create({ title: 'Patch me', description: 'Please' });
    const res = await request(app)
      .patch(`/api/jobs/${job._id}`)
      .send({ status: 'Banana' });
    expect(res.status).toBe(400);
  });
});

describe('DELETE /api/jobs/:id', () => {
  it('deletes a job', async () => {
    const job = await JobRequest.create({ title: 'Delete me', description: 'Gone soon' });
    const res = await request(app).delete(`/api/jobs/${job._id}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(String(job._id));
    const found = await JobRequest.findById(job._id);
    expect(found).toBeNull();
  });

  it('returns 404 for unknown id', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).delete(`/api/jobs/${fakeId}`);
    expect(res.status).toBe(404);
  });
});
