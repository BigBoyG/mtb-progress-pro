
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
  await prisma.user.create({
    data: {
      email: 'admin@mtbpro.com',
      password,
      name: 'Super Admin',
      role: 'ADMIN',
    },
  })

  // Coaches
  const coach1 = await prisma.user.create({
    data: {
      email: 'mike@mtbpro.com',
      password,
      name: 'Coach Mike',
      role: 'COACH',
    },
  })

  const coach2 = await prisma.user.create({
    data: {
      email: 'sarah@mtbpro.com',
      password,
      name: 'Coach Sarah',
      role: 'COACH',
    },
  })

  const coach3 = await prisma.user.create({
    data: {
      email: 'jake@mtbpro.com',
      password,
      name: 'Coach Jake',
      role: 'COACH',
    },
  })

  // Students - assigned to coaches
  await prisma.user.create({
    data: {
      email: 'rob@mtbpro.com',
      password,
      name: 'Rider Rob',
      role: 'STUDENT',
      coachId: coach1.id,
    },
  })

  await prisma.user.create({
    data: {
      email: 'emma@mtbpro.com',
      password,
      name: 'Emma Trail',
      role: 'STUDENT',
      coachId: coach1.id,
    },
  })

  await prisma.user.create({
    data: {
      email: 'lucas@mtbpro.com',
      password,
      name: 'Lucas Downhill',
      role: 'STUDENT',
      coachId: coach2.id,
    },
  })

  await prisma.user.create({
    data: {
      email: 'mia@mtbpro.com',
      password,
      name: 'Mia Jumps',
      role: 'STUDENT',
      coachId: coach2.id,
    },
  })

  await prisma.user.create({
    data: {
      email: 'noah@mtbpro.com',
      password,
      name: 'Noah Rocks',
      role: 'STUDENT',
      coachId: coach3.id,
    },
  })

  // Unassigned students (for admin to assign)
  await prisma.user.create({
    data: {
      email: 'olivia@mtbpro.com',
      password,
      name: 'Olivia Newbie',
      role: 'STUDENT',
      coachId: null,
    },
  })

  await prisma.user.create({
    data: {
      email: 'liam@mtbpro.com',
      password,
      name: 'Liam Beginner',
      role: 'STUDENT',
      coachId: null,
    },
  })

  await prisma.user.create({
    data: {
      email: 'sophia@mtbpro.com',
      password,
      name: 'Sophia Starter',
      role: 'STUDENT',
      coachId: null,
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
