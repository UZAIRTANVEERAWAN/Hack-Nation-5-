import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('Seeding Demo Opportunities...');

    const opportunities = [
        {
            title: 'Junior Frontend Developer',
            companyName: 'GlobalTech Remote',
            opportunityType: 'job',
            description: 'Looking for a passionate junior developer who knows Next.js, React, and Tailwind regardless of degree.',
            requiredSkills: ['React', 'Next.js', 'Tailwind CSS', 'Web Development'],
            preferredSkills: ['TypeScript'],
            location: 'Global / Remote',
            remoteOk: true,
            compensationRange: '$40,000 - $60,000'
        },
        {
            title: 'Web App Freelancer',
            companyName: 'Accra Local Businesses',
            opportunityType: 'contract',
            description: 'Local consortium looking for someone to build fast responsive websites for shop owners.',
            requiredSkills: ['Web Development', 'UI Design', 'HTML/CSS', 'JavaScript'],
            preferredSkills: ['React', 'Node.js'],
            location: 'Accra, Ghana',
            remoteOk: true,
            compensationRange: 'GHS 10,000 / project'
        },
        {
            title: 'Open Source Mentorship',
            companyName: 'Tech For Good',
            opportunityType: 'mentorship',
            description: 'Senior engineers mentoring young developers from emerging markets. Goal is to contribute to major open source repos.',
            requiredSkills: ['Git', 'JavaScript', 'Problem Solving'],
            preferredSkills: ['Python', 'Open Source'],
            location: 'Remote',
            remoteOk: true,
            compensationRange: 'Unpaid (Mentoship grant)'
        }
    ];

    await prisma.opportunity.deleteMany();

    for (const opp of opportunities) {
        const o = await prisma.opportunity.create({ data: opp });
        console.log(`Created opportunity: ${o.title}`);
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
