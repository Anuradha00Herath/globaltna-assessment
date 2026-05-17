require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const JobRequest = require('./models/JobRequest');

const sampleJobs = [
  {
    title: 'Leaking kitchen tap needs urgent fix',
    description:
      'The kitchen tap has been dripping constantly for two weeks. Washer replacement or full tap replacement may be needed. Running up the water bill.',
    category: 'Plumbing',
    location: 'Glasgow',
    contactName: 'Sarah Mitchell',
    contactEmail: 'sarah.mitchell@email.com',
    status: 'Open',
  },
  {
    title: 'Rewire living room sockets — 4 outlets not working',
    description:
      'Four power sockets in the living room have stopped working after a fuse blew. Need an electrician to inspect and rewire if necessary. House built in 1980s.',
    category: 'Electrical',
    location: 'Edinburgh',
    contactName: 'James Dornan',
    contactEmail: 'jdornan@outlook.com',
    status: 'Open',
  },
  {
    title: 'Full interior repaint — 3 bedroom flat',
    description:
      'Need walls and ceilings repainted throughout a 3-bedroom flat. Currently magnolia throughout, want fresh white on ceilings and a warm grey on walls. All furniture can be moved.',
    category: 'Painting',
    location: 'Aberdeen',
    contactName: 'Fiona Laing',
    contactEmail: 'fiona.laing@gmail.com',
    status: 'In Progress',
  },
  {
    title: 'Bespoke fitted wardrobes for master bedroom',
    description:
      'Looking for a joiner to build fitted wardrobes along a 4m wall in the master bedroom. Alcove on one side. Prefer a shaker style with soft-close doors.',
    category: 'Joinery',
    location: 'Inverness',
    contactName: 'Callum Ross',
    contactEmail: 'callum.ross@yahoo.com',
    status: 'Open',
  },
  {
    title: 'Outdoor decking installation — 20 sqm garden',
    description:
      'Want a decking area built in the back garden. Approx 20 square metres, flat ground. Would like composite decking if the budget allows, otherwise treated timber.',
    category: 'Joinery',
    location: 'Perth',
    contactName: 'Morag Henderson',
    contactEmail: 'morag.h@icloud.com',
    status: 'Closed',
  },
  {
    title: 'Bathroom ceiling light replacement',
    description:
      'The ceiling light fitting in the main bathroom needs replacing. The old fitting is cracked. Need an IP65-rated fitting installed safely in a wet zone.',
    category: 'Electrical',
    location: 'Dundee',
    contactName: 'Derek Burns',
    contactEmail: 'derek_burns@email.co.uk',
    status: 'Open',
  },
  {
    title: 'External front door painting and wood repair',
    description:
      'Solid wood front door has some rot at the bottom and the paint is flaking badly. Need the rot treated, filled, and the whole door sanded and repainted. Period property.',
    category: 'Painting',
    location: 'Stirling',
    contactName: 'Aileen Fraser',
    contactEmail: 'a.fraser@hotmail.com',
    status: 'Open',
  },
  {
    title: 'Boiler room pipe lagging and insulation',
    description:
      'Pipes in the utility room need lagging to prevent freezing in winter. About 8 metres of exposed copper pipe. Boiler itself was recently serviced.',
    category: 'Plumbing',
    location: 'Falkirk',
    contactName: 'Graeme Kerr',
    contactEmail: 'graeme.kerr@gmail.com',
    status: 'Open',
  },
];

const seed = async () => {
  await connectDB();
  await JobRequest.deleteMany({});
  const inserted = await JobRequest.insertMany(sampleJobs);
  console.log(`Seeded ${inserted.length} jobs successfully.`);
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
