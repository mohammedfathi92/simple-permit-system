import { PrismaClient, PermitStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Arabic names and permit types
  const permitApplications = [
    {
      applicationName: 'أحمد محمد العلي',
      applicantEmail: 'ahmed.ali@example.com',
      permitType: 'تصريح بناء',
      applicationStatus: PermitStatus.Pending,
    },
    {
      applicationName: 'فاطمة عبدالله السالم',
      applicantEmail: 'fatima.salem@example.com',
      permitType: 'تصريح تجاري',
      applicationStatus: PermitStatus.Approved,
    },
    {
      applicationName: 'خالد سعد الدوسري',
      applicantEmail: 'khalid.dosari@example.com',
      permitType: 'تصريح سكني',
      applicationStatus: PermitStatus.Pending,
    },
    {
      applicationName: 'نورة حمد المطيري',
      applicantEmail: 'nora.mutairi@example.com',
      permitType: 'تصريح بناء',
      applicationStatus: PermitStatus.Approved,
    },
    {
      applicationName: 'عبدالرحمن يوسف القحطاني',
      applicantEmail: 'abdulrahman.qhtani@example.com',
      permitType: 'تصريح تجاري',
      applicationStatus: PermitStatus.Rejected,
    },
    {
      applicationName: 'سارة علي الزهراني',
      applicantEmail: 'sara.zahrani@example.com',
      permitType: 'تصريح سكني',
      applicationStatus: PermitStatus.Pending,
    },
    {
      applicationName: 'محمد فهد الشمري',
      applicantEmail: 'mohammed.shamri@example.com',
      permitType: 'تصريح بناء',
      applicationStatus: PermitStatus.Approved,
    },
    {
      applicationName: 'لينا عبدالعزيز الحربي',
      applicantEmail: 'lina.harbi@example.com',
      permitType: 'تصريح تجاري',
      applicationStatus: PermitStatus.Pending,
    },
    {
      applicationName: 'يوسف إبراهيم العتيبي',
      applicantEmail: 'youssef.otaibi@example.com',
      permitType: 'تصريح سكني',
      applicationStatus: PermitStatus.Approved,
    },
    {
      applicationName: 'مريم خالد الغامدي',
      applicantEmail: 'mariam.ghamdi@example.com',
      permitType: 'تصريح بناء',
      applicationStatus: PermitStatus.Pending,
    },
  ];

  // Clear existing data (optional - comment out if you want to keep existing data)
  console.log('🗑️  Clearing existing permit applications...');
  await prisma.permitApplication.deleteMany({});

  // Create seed data
  console.log('📝 Creating permit applications...');
  for (const permit of permitApplications) {
    await prisma.permitApplication.create({
      data: permit,
    });
  }

  console.log(`✅ Created ${permitApplications.length} permit applications`);
  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

