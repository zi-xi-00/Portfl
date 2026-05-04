import 'dotenv/config'
import mongoose from 'mongoose'
import { User } from './models/User'
import { Content } from './models/Content'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/airtac'

async function seed() {
  await mongoose.connect(MONGODB_URI)
  console.log('Connected to MongoDB')

  // Seed admin user
  const existing = await User.findOne({ username: 'admin' })
  if (!existing) {
    await User.create({ username: 'admin', password: 'AirTac@2024!' })
    console.log('Admin user created: admin / AirTac@2024!')
  } else {
    console.log('Admin user already exists')
  }

  // Seed default content
  const content = await Content.findOne()
  if (!content) {
    await Content.create({})
    console.log('Default content seeded')
  } else {
    console.log('Content already exists')
  }

  await mongoose.disconnect()
  console.log('Done.')
}

seed().catch(console.error)
