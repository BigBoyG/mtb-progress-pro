
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // 1. Create Skills
  const skillsData = [
    // Foundational
    { title: 'Body Position', category: 'Foundational', metric: 'Stability through rough terrain' },
    { title: 'Braking Control', category: 'Foundational', metric: 'Stopping distance and "skid-free" deceleration' },
    { title: 'Cornering (Flat)', category: 'Foundational', metric: 'Exit speed and traction management' },
    // Technical
    { title: 'Technical Climbing', category: 'Technical', metric: 'Ability to clear "no-dab" sections' },
    { title: 'Cornering (Berms)', category: 'Technical', metric: 'G-force management and high-line vs. low-line consistency' },
    { title: 'Rock Gardens/Roots', category: 'Technical', metric: 'Speed retention through high-frequency bumps' },
    // Airtime
    { title: 'Bunny Hops', category: 'Airtime', metric: 'Maximum obstacle height cleared' },
    { title: 'Manuals/Wheelies', category: 'Airtime', metric: 'Distance held in meters' },
    { title: 'Drops', category: 'Airtime', metric: 'Max drop height with a smooth transition' },
    { title: 'Jumping', category: 'Airtime', metric: 'Ability to clear specific "tabletop" lengths consistently' },
  ]

  console.log('Seeding skills...')
  for (const skill of skillsData) {
    await prisma.skill.create({
      data: skill,
    })
  }

  // 2. Create Demo Users
  const password = await bcrypt.hash('password123', 10)

  // Admin
  const admin = await prisma.user.create({
    data: {
      email: 'admin@mtbpro.com',
      password,
      name: 'Super Admin',
      role: 'ADMIN',
    },
  })

  // Coach
  const coach = await prisma.user.create({
    data: {
      email: 'coach@mtbpro.com',
      password,
      name: 'Coach Mike',
      role: 'COACH',
    },
  })

  // Student
  const student = await prisma.user.create({
    data: {
      email: 'student@mtbpro.com',
      password,
      name: 'Rider Rob',
      role: 'STUDENT',
      coachId: coach.id,
    },
  })

  console.log('Seeding completed.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
