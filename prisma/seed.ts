
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // 0. Clear existing data
  console.log('Clearing existing data...')
  await prisma.userBadge.deleteMany({})
  await prisma.badge.deleteMany({})
  await prisma.eventAttendee.deleteMany({})
  await prisma.event.deleteMany({})
  await prisma.rideLog.deleteMany({})
  await prisma.userSkill.deleteMany({})
  await prisma.skill.deleteMany({})
  await prisma.user.deleteMany({})

  // 1. Create Badges
  const badgesData = [
    { name: 'Kickstand Up', description: 'Mastered the neutral body position basics.', icon: 'Bike', category: 'Foundational', tier: 'BRONZE', requirement: 3 },
    { name: 'Trail Sentinel', description: 'Consistent balance and braking control.', icon: 'Shield', category: 'Foundational', tier: 'SILVER', requirement: 7 },
    { name: 'Zen Master', description: 'Flow state achieved on foundational trails.', icon: 'Wind', category: 'Foundational', tier: 'GOLD', requirement: 10 },

    { name: 'Roller Rider', description: 'Cleaning basic rollers and bumps.', icon: 'Mountain', category: 'Airtime', tier: 'BRONZE', requirement: 3 },
    { name: 'Tabletop Flyer', description: 'Consistent wheels-off-ground time.', icon: 'Plane', category: 'Airtime', tier: 'SILVER', requirement: 7 },
    { name: 'Gravity Defier', description: 'Conquering the big drops and gaps safely.', icon: 'Zap', category: 'Airtime', tier: 'GOLD', requirement: 10 },

    { name: 'Root Wrangler', description: 'Smooth through small root sections.', icon: 'Trees', category: 'Technical', tier: 'BRONZE', requirement: 3 },
    { name: 'Rock Star', description: 'Solid line choice through rock gardens.', icon: 'Gem', category: 'Technical', tier: 'SILVER', requirement: 7 },
    { name: 'Tech Surgeon', description: 'Precision riding through the gnarliest trails.', icon: 'Activity', category: 'Technical', tier: 'GOLD', requirement: 10 },
  ]

  console.log('Seeding badges...')
  for (const badge of badgesData) {
    await prisma.badge.create({ data: badge })
  }

  // 2. Create Skills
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
      age: 28,
      bikeType: 'Enduro'
    },
  })

  await prisma.user.create({
    data: {
      email: 'emma@mtbpro.com',
      password,
      name: 'Emma Trail',
      role: 'STUDENT',
      coachId: coach1.id,
      age: 24,
      bikeType: 'Hardtail'
    },
  })

  await prisma.user.create({
    data: {
      email: 'lucas@mtbpro.com',
      password,
      name: 'Lucas Downhill',
      role: 'STUDENT',
      coachId: coach2.id,
      age: 32,
      bikeType: 'DH'
    },
  })

  await prisma.user.create({
    data: {
      email: 'mia@mtbpro.com',
      password,
      name: 'Mia Jumps',
      role: 'STUDENT',
      coachId: coach2.id,
      age: 19,
      bikeType: 'Full-Suspension'
    },
  })

  await prisma.user.create({
    data: {
      email: 'noah@mtbpro.com',
      password,
      name: 'Noah Rocks',
      role: 'STUDENT',
      coachId: coach3.id,
      age: 27,
      bikeType: 'Enduro'
    },
  })

  // Unassigned students
  await prisma.user.create({
    data: {
      email: 'olivia@mtbpro.com',
      password,
      name: 'Olivia Newbie',
      role: 'STUDENT',
      coachId: null,
      age: 22,
      bikeType: 'Hardtail'
    },
  })

  await prisma.user.create({
    data: {
      email: 'liam@mtbpro.com',
      password,
      name: 'Liam Beginner',
      role: 'STUDENT',
      coachId: null,
      age: 25,
      bikeType: 'Hardtail'
    },
  })

  await prisma.user.create({
    data: {
      email: 'sophia@mtbpro.com',
      password,
      name: 'Sophia Starter',
      role: 'STUDENT',
      coachId: null,
      age: 30,
      bikeType: 'Full-Suspension'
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
