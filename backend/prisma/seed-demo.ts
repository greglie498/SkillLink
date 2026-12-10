import { PrismaClient, type ApplicationStatus, type OpportunityStatus, type VerificationStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();
const DAY = 86_400_000;
const today = Date.parse(new Date().toISOString().slice(0, 10) + 'T00:00:00Z');
const dateIn = (days: number) => new Date(today + days * DAY);
const ago = (days: number) => new Date(Date.now() - days * DAY);

type Level = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

interface TalentDef {
    email: string;
    name: string;
    headline: string;
    location: string;
    availability: string;
    skills: [string, Level][];
}

interface BusinessDef {
    email: string;
    slug: string;
    name: string;
    industry: string;
    contact: string;
    verification: VerificationStatus;
}

const talents: TalentDef[] = [
    { email: 'amina@example.com', name: 'Amina Odhiambo', headline: 'Full-stack developer', location: 'Nairobi, Kenya', availability: '15 hrs/week',
        skills: [['React', 'ADVANCED'], ['Node.js', 'ADVANCED'], ['PostgreSQL', 'INTERMEDIATE']] },
    { email: 'brian@example.com', name: 'Brian Kamau', headline: 'UI and frontend developer', location: 'Nairobi, Kenya', availability: '20 hrs/week',
        skills: [['React', 'INTERMEDIATE'], ['Tailwind CSS', 'ADVANCED'], ['Canva', 'INTERMEDIATE']] },
    { email: 'carol@example.com', name: 'Carol Mwangi', headline: 'Content creator', location: 'Mombasa, Kenya', availability: '10 hrs/week',
        skills: [['Content Writing', 'ADVANCED'], ['Canva', 'INTERMEDIATE']] },
    { email: 'david@example.com', name: 'David Otieno', headline: 'Mobile developer', location: 'Kisumu, Kenya', availability: '12 hrs/week',
        skills: [['React Native', 'ADVANCED'], ['TypeScript', 'INTERMEDIATE'], ['React', 'INTERMEDIATE']] },
    { email: 'elijah.kiprop@example.com', name: 'Elijah Kiprop', headline: 'Backend engineer', location: 'Eldoret, Kenya', availability: '20 hrs/week',
        skills: [['Node.js', 'ADVANCED'], ['PostgreSQL', 'ADVANCED']] },
    { email: 'faith.njeri@example.com', name: 'Faith Njeri', headline: 'Frontend and UI developer', location: 'Nairobi, Kenya', availability: '15 hrs/week',
        skills: [['React', 'ADVANCED'], ['Tailwind CSS', 'ADVANCED'], ['TypeScript', 'INTERMEDIATE']] },
    { email: 'george.omondi@example.com', name: 'George Omondi', headline: 'Mobile app developer', location: 'Kisumu, Kenya', availability: '15 hrs/week',
        skills: [['React Native', 'INTERMEDIATE'], ['TypeScript', 'INTERMEDIATE']] },
    { email: 'hannah.mutua@example.com', name: 'Hannah Mutua', headline: 'Brand and graphic designer', location: 'Machakos, Kenya', availability: '12 hrs/week',
        skills: [['Canva', 'ADVANCED'], ['Content Writing', 'INTERMEDIATE']] },
    { email: 'isaac.wachira@example.com', name: 'Isaac Wachira', headline: 'Full-stack web developer', location: 'Nyeri, Kenya', availability: '25 hrs/week',
        skills: [['React', 'INTERMEDIATE'], ['Node.js', 'INTERMEDIATE'], ['PostgreSQL', 'INTERMEDIATE']] },
    { email: 'joyce.akinyi@example.com', name: 'Joyce Akinyi', headline: 'Digital copywriter', location: 'Nairobi, Kenya', availability: '10 hrs/week',
        skills: [['Content Writing', 'ADVANCED']] },
    { email: 'kelvin.korir@example.com', name: 'Kelvin Korir', headline: 'TypeScript frontend developer', location: 'Nakuru, Kenya', availability: '18 hrs/week',
        skills: [['React', 'ADVANCED'], ['TypeScript', 'ADVANCED'], ['Tailwind CSS', 'INTERMEDIATE']] },
    { email: 'lucy.wanjiru@example.com', name: 'Lucy Wanjiru', headline: 'Social media and content specialist', location: 'Thika, Kenya', availability: '15 hrs/week',
        skills: [['Content Writing', 'INTERMEDIATE'], ['Canva', 'ADVANCED']] },
    { email: 'martin.mwenda@example.com', name: 'Martin Mwenda', headline: 'API and database developer', location: 'Meru, Kenya', availability: '20 hrs/week',
        skills: [['Node.js', 'ADVANCED'], ['PostgreSQL', 'ADVANCED'], ['TypeScript', 'INTERMEDIATE']] },
    { email: 'naomi.chebet@example.com', name: 'Naomi Chebet', headline: 'React Native developer', location: 'Eldoret, Kenya', availability: '12 hrs/week',
        skills: [['React Native', 'ADVANCED'], ['React', 'INTERMEDIATE']] },
    { email: 'oscar.nyambura@example.com', name: 'Oscar Nyambura', headline: 'UI designer and frontend builder', location: 'Nairobi, Kenya', availability: '16 hrs/week',
        skills: [['Tailwind CSS', 'ADVANCED'], ['Canva', 'INTERMEDIATE'], ['React', 'BEGINNER']] },
    { email: 'patricia.awuor@example.com', name: 'Patricia Awuor', headline: 'Technical and blog writer', location: 'Kisumu, Kenya', availability: '10 hrs/week',
        skills: [['Content Writing', 'ADVANCED'], ['Canva', 'BEGINNER']] },
    { email: 'quentin.kimani@example.com', name: 'Quentin Kimani', headline: 'Full-stack JavaScript developer', location: 'Nairobi, Kenya', availability: '20 hrs/week',
        skills: [['React', 'INTERMEDIATE'], ['Node.js', 'ADVANCED'], ['TypeScript', 'INTERMEDIATE']] },
    { email: 'rachel.muthoni@example.com', name: 'Rachel Muthoni', headline: 'Visual content designer', location: 'Mombasa, Kenya', availability: '14 hrs/week',
        skills: [['Canva', 'ADVANCED'], ['Content Writing', 'INTERMEDIATE']] },
    { email: 'samuel.kiptoo@example.com', name: 'Samuel Kiptoo', headline: 'Database and backend engineer', location: 'Nakuru, Kenya', availability: '15 hrs/week',
        skills: [['PostgreSQL', 'ADVANCED'], ['Node.js', 'INTERMEDIATE']] },
    { email: 'teresa.nduta@example.com', name: 'Teresa Nduta', headline: 'Frontend engineer', location: 'Nairobi, Kenya', availability: '20 hrs/week',
        skills: [['React', 'ADVANCED'], ['Tailwind CSS', 'ADVANCED']] },
    { email: 'ulysses.ochieng@example.com', name: 'Ulysses Ochieng', headline: 'Cross-platform mobile developer', location: 'Mombasa, Kenya', availability: '10 hrs/week',
        skills: [['React Native', 'INTERMEDIATE'], ['TypeScript', 'ADVANCED']] },
    { email: 'vera.karanja@example.com', name: 'Vera Karanja', headline: 'Marketing copywriter', location: 'Nairobi, Kenya', availability: '12 hrs/week',
        skills: [['Content Writing', 'ADVANCED'], ['Canva', 'INTERMEDIATE']] },
    { email: 'wilson.rotich@example.com', name: 'Wilson Rotich', headline: 'Web application developer', location: 'Kericho, Kenya', availability: '18 hrs/week',
        skills: [['React', 'INTERMEDIATE'], ['Node.js', 'INTERMEDIATE'], ['PostgreSQL', 'BEGINNER']] },
    { email: 'yvonne.adongo@example.com', name: 'Yvonne Adongo', headline: 'Creative designer', location: 'Kisumu, Kenya', availability: '15 hrs/week',
        skills: [['Canva', 'ADVANCED'], ['Tailwind CSS', 'INTERMEDIATE']] },
    { email: 'zachary.gitau@example.com', name: 'Zachary Gitau', headline: 'TypeScript and React engineer', location: 'Nairobi, Kenya', availability: '22 hrs/week',
        skills: [['TypeScript', 'ADVANCED'], ['React', 'ADVANCED'], ['Node.js', 'INTERMEDIATE']] },
    { email: 'abigail.wambui@example.com', name: 'Abigail Wambui', headline: 'Content strategist and writer', location: 'Nyeri, Kenya', availability: '10 hrs/week',
        skills: [['Content Writing', 'ADVANCED']] },
    { email: 'benjamin.barasa@example.com', name: 'Benjamin Barasa', headline: 'Mobile and web developer', location: 'Bungoma, Kenya', availability: '16 hrs/week',
        skills: [['React Native', 'INTERMEDIATE'], ['React', 'INTERMEDIATE'], ['PostgreSQL', 'INTERMEDIATE']] },
    { email: 'claire.bosire@example.com', name: 'Claire Bosire', headline: 'UI and brand designer', location: 'Nairobi, Kenya', availability: '14 hrs/week',
        skills: [['Canva', 'ADVANCED'], ['Tailwind CSS', 'INTERMEDIATE'], ['Content Writing', 'BEGINNER']] },
];

const businesses: BusinessDef[] = [
    { email: 'quickbook@example.test', slug: 'quickbook', name: 'QuickBook Kenya', industry: 'Software', contact: 'Peter Njoroge', verification: 'VERIFIED' },
    { email: 'mamamboga@example.test', slug: 'mama-mboga', name: 'Mama Mboga Supplies', industry: 'Retail', contact: 'Grace Wanjiku', verification: 'PENDING' },
    { email: 'urbanroots@example.test', slug: 'urban-roots', name: 'Urban Roots Cafe', industry: 'Food and beverage', contact: 'Sam Ochieng', verification: 'PENDING' },
    { email: 'savannahpay@example.test', slug: 'savannah-pay', name: 'Savannah Pay Ltd', industry: 'Fintech', contact: 'Daniel Maina', verification: 'VERIFIED' },
    { email: 'kilimofresh@example.test', slug: 'kilimo-fresh', name: 'Kilimo Fresh Produce', industry: 'Agriculture', contact: 'Esther Nekesa', verification: 'VERIFIED' },
    { email: 'riftvalleyroasters@example.test', slug: 'rift-valley-roasters', name: 'Rift Valley Roasters', industry: 'Food and beverage', contact: 'Joseph Kiprono', verification: 'PENDING' },
    { email: 'coastalstays@example.test', slug: 'coastal-stays', name: 'Coastal Stays Kenya', industry: 'Hospitality', contact: 'Mariam Hassan', verification: 'PENDING' },
    { email: 'highlandhealth@example.test', slug: 'highland-health', name: 'Highland Health Clinic', industry: 'Healthcare', contact: 'Pauline Chepngeno', verification: 'VERIFIED' },
    { email: 'nairobigear@example.test', slug: 'nairobi-gear', name: 'Nairobi Gear Collective', industry: 'Retail', contact: 'Stephen Kamau', verification: 'PENDING' },
];

interface OppDef {
    owner: string; title: string; category: string; type: string; skills: string[];
    weeks: number; amount: number; remote: boolean; location?: string; days: number; status: OpportunityStatus;
}

const NC = 'owner@nairobicrafts.test';
const QB = 'quickbook@example.test';
const opps: OppDef[] = [
    { owner: NC, title: 'Product Photography Editing', category: 'Design', type: 'Project', skills: ['Canva'], weeks: 2, amount: 12000, remote: true, days: 14, status: 'PUBLISHED' },
    { owner: NC, title: 'Website Copywriting', category: 'Content & Marketing', type: 'Project', skills: ['Content Writing'], weeks: 1, amount: 6000, remote: true, days: 3, status: 'PUBLISHED' },
    { owner: NC, title: 'Logo Refresh', category: 'Design', type: 'Project', skills: ['Canva'], weeks: 1, amount: 5000, remote: true, days: 30, status: 'DRAFT' },
    { owner: QB, title: 'Mobile App Bug Fixes', category: 'Mobile Development', type: 'Project', skills: ['React Native', 'TypeScript'], weeks: 2, amount: 20000, remote: true, days: 10, status: 'PUBLISHED' },
    { owner: QB, title: 'API Integration for Booking System', category: 'Web Development', type: 'Project', skills: ['Node.js', 'PostgreSQL'], weeks: 2, amount: 18000, remote: true, days: 12, status: 'PUBLISHED' },
    { owner: QB, title: 'Customer Dashboard Prototype', category: 'Web Development', type: 'Project', skills: ['React', 'Tailwind CSS', 'TypeScript'], weeks: 3, amount: 22000, remote: true, days: 20, status: 'PUBLISHED' },
    { owner: QB, title: 'Newsletter Setup', category: 'Content & Marketing', type: 'Internship', skills: ['Content Writing', 'Canva'], weeks: 4, amount: 8000, remote: false, location: 'Nairobi', days: 5, status: 'CLOSED' },
];

const apps: { talent: string; title: string; status: ApplicationStatus; daysAgo: number }[] = [
    { talent: 'amina@example.com', title: 'Frontend Developer for E-commerce Site', status: 'SHORTLISTED', daysAgo: 4 },
    { talent: 'brian@example.com', title: 'Frontend Developer for E-commerce Site', status: 'SUBMITTED', daysAgo: 9 },
    { talent: 'david@example.com', title: 'Frontend Developer for E-commerce Site', status: 'REJECTED', daysAgo: 6 },
    { talent: 'amina@example.com', title: 'API Integration for Booking System', status: 'SELECTED', daysAgo: 8 },
    { talent: 'david@example.com', title: 'Mobile App Bug Fixes', status: 'SUBMITTED', daysAgo: 2 },
    { talent: 'brian@example.com', title: 'Customer Dashboard Prototype', status: 'SUBMITTED', daysAgo: 1 },
    { talent: 'jane@example.com', title: 'Customer Dashboard Prototype', status: 'SHORTLISTED', daysAgo: 3 },
    { talent: 'carol@example.com', title: 'Website Copywriting', status: 'SUBMITTED', daysAgo: 10 },
    { talent: 'carol@example.com', title: 'Newsletter Setup', status: 'SELECTED', daysAgo: 30 },
    { talent: 'david@example.com', title: 'API Integration for Booking System', status: 'SELECTED', daysAgo: 40 },
    { talent: 'amina@example.com', title: 'Website Copywriting', status: 'SELECTED', daysAgo: 25 },
    { talent: 'brian@example.com', title: 'Product Photography Editing', status: 'SELECTED', daysAgo: 20 },
];

async function main() {
    const [skillRows, categoryRows, typeRows] = await Promise.all([
        prisma.skill.findMany(),
        prisma.category.findMany(),
        prisma.opportunityType.findMany(),
    ]);
    const skillId = Object.fromEntries(skillRows.map((s) => [s.name, s.id]));
    const categoryId = Object.fromEntries(categoryRows.map((c) => [c.name, c.id]));
    const typeId = Object.fromEntries(typeRows.map((t) => [t.name, t.id]));
    if (!skillId['React']) throw new Error('Run the base seed first: npx prisma db seed');

    const passwordHash = await bcrypt.hash('Password123', 12);

    for (const t of talents) {
        await prisma.user.upsert({
            where: { email: t.email },
            update: {},
            create: {
                email: t.email,
                passwordHash,
                role: 'TALENT',
                emailVerified: true,
                talentProfile: {
                    create: {
                        fullName: t.name,
                        headline: t.headline,
                        bio: 'Demo account for SkillLink.',
                        location: t.location,
                        availability: t.availability,
                        skills: {
                            create: t.skills
                                .filter(([name]) => Boolean(skillId[name]))
                                .map(([name, proficiency]) => ({ skillId: skillId[name], proficiency })),
                        },
                    },
                },
            },
        });
    }

    for (const b of businesses) {
        const user = await prisma.user.upsert({
            where: { email: b.email },
            update: {},
            create: {
                email: b.email,
                passwordHash,
                role: 'BUSINESS',
                emailVerified: true,
                businessProfile: {
                    create: {
                        organisationName: b.name,
                        industry: b.industry,
                        description: 'Demo business for SkillLink.',
                        contactPerson: b.contact,
                        location: 'Nairobi, Kenya',
                        verification: b.verification,
                    },
                },
            },
            include: { businessProfile: true },
        });
        if (b.verification === 'PENDING' && user.businessProfile) {
            const existing = await prisma.verificationSubmission.count({ where: { businessProfileId: user.businessProfile.id } });
            if (existing === 0) {
                await prisma.verificationSubmission.create({
                    data: {
                        businessProfileId: user.businessProfile.id,
                        documentUrl: `https://example.com/demo-documents/${b.slug}.pdf`,
                    },
                });
            }
        }
    }

    const owners = await prisma.user.findMany({
        where: { role: 'BUSINESS' },
        select: { email: true, businessProfile: { select: { id: true } } },
    });
    const businessId = Object.fromEntries(
        owners.filter((o) => o.businessProfile).map((o) => [o.email, o.businessProfile!.id]),
    );

    for (const o of opps) {
        const businessProfileId = businessId[o.owner];
        if (!businessProfileId) {
            console.warn(`Skipped "${o.title}": business ${o.owner} not found`);
            continue;
        }
        if (await prisma.opportunity.findFirst({ where: { title: o.title } })) continue;
        await prisma.opportunity.create({
            data: {
                businessProfileId,
                categoryId: categoryId[o.category],
                typeId: typeId[o.type],
                title: o.title,
                description: `${o.title}. Demo opportunity created for the SkillLink prototype.`,
                durationWeeks: o.weeks,
                compensationAmount: o.amount,
                isRemote: o.remote,
                location: o.location,
                deadline: dateIn(o.days),
                status: o.status,
                skills: {
                    create: o.skills.filter((s) => Boolean(skillId[s])).map((s) => ({ skillId: skillId[s] })),
                },
            },
        });
    }

    const talentRows = await prisma.talentProfile.findMany({ select: { id: true, user: { select: { email: true } } } });
    const talentId = Object.fromEntries(talentRows.map((t) => [t.user.email, t.id]));
    const oppRows = await prisma.opportunity.findMany({ select: { id: true, title: true } });
    const oppId = Object.fromEntries(oppRows.map((o) => [o.title, o.id]));

    for (const a of apps) {
        const opportunityId = oppId[a.title];
        const talentProfileId = talentId[a.talent];
        if (!opportunityId || !talentProfileId) {
            console.warn(`Skipped application: ${a.talent} -> ${a.title}`);
            continue;
        }
        const application = await prisma.application.upsert({
            where: { opportunityId_talentProfileId: { opportunityId, talentProfileId } },
            update: {},
            create: {
                opportunityId,
                talentProfileId,
                status: a.status,
                createdAt: ago(a.daysAgo),
                proposal: 'I have the skills this project needs and can start right away. Demo application.',
            },
        });
        if (application.status === 'SELECTED') {
            await prisma.project.upsert({
                where: { applicationId: application.id },
                update: {},
                create: { applicationId: application.id, status: 'IN_PROGRESS', startedAt: ago(5) },
            });
        }
    }

    // Finished projects with feedback, so ratings show up in the demo
    const userRows = await prisma.user.findMany({ select: { id: true, email: true } });
    const userId = Object.fromEntries(userRows.map((u) => [u.email, u.id]));

    const finished: {
        talent: string;
        title: string;
        owner: string;
        completedDaysAgo: number;
        byBusiness?: { rating: number; comment: string };
        byTalent?: { rating: number; comment: string };
    }[] = [
        {
            talent: 'carol@example.com', title: 'Newsletter Setup', owner: QB, completedDaysAgo: 4,
            byBusiness: { rating: 5, comment: 'Delivered early and the content was ready to send.' },
            byTalent: { rating: 4, comment: 'Clear brief and quick feedback throughout.' },
        },
        {
            // Only the business reviewed, but the 14 day window has passed, so it is visible
            talent: 'david@example.com', title: 'API Integration for Booking System', owner: QB, completedDaysAgo: 20,
            byBusiness: { rating: 4, comment: 'Solid work, a few small fixes were needed at review.' },
        },
        {
            talent: 'amina@example.com', title: 'Website Copywriting', owner: NC, completedDaysAgo: 10,
            byBusiness: { rating: 5, comment: 'Excellent copy that matched our brand voice.' },
            byTalent: { rating: 5, comment: 'Friendly, organised and attentive to detail.' },
        },
        {
            // Only the talent reviewed and the window is still open, so it stays hidden
            talent: 'brian@example.com', title: 'Product Photography Editing', owner: NC, completedDaysAgo: 6,
            byTalent: { rating: 4, comment: 'Good communication, though feedback came late.' },
        },
    ];

    for (const f of finished) {
        const opportunityId = oppId[f.title];
        const talentProfileId = talentId[f.talent];
        if (!opportunityId || !talentProfileId) continue;

        const application = await prisma.application.findUnique({
            where: { opportunityId_talentProfileId: { opportunityId, talentProfileId } },
            select: { id: true },
        });
        if (!application) continue;

        const project = await prisma.project.update({
            where: { applicationId: application.id },
            data: { status: 'COMPLETED', startedAt: ago(f.completedDaysAgo + 14), completedAt: ago(f.completedDaysAgo) },
            select: { id: true },
        });

        const entries = [
            f.byBusiness && { authorUserId: userId[f.owner], ...f.byBusiness },
            f.byTalent && { authorUserId: userId[f.talent], ...f.byTalent },
        ].filter(Boolean) as { authorUserId: string; rating: number; comment: string }[];

        for (const e of entries) {
            if (!e.authorUserId) continue;
            await prisma.feedback.upsert({
                where: { projectId_authorUserId: { projectId: project.id, authorUserId: e.authorUserId } },
                update: {},
                create: { projectId: project.id, authorUserId: e.authorUserId, rating: e.rating, comment: e.comment },
            });
        }
    }

    console.log('Demo data ready (safe to run again).');
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());