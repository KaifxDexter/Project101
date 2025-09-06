
import type { Campaign, Donation } from './types';

export const campaigns: Campaign[] = [
  {
    id: '1',
    title: 'Help Priya Fight a Rare Medical Condition',
    description:
      "Priya, a vibrant 24-year-old, has been diagnosed with a rare autoimmune disorder that requires immediate and intensive treatment. Her family has exhausted their savings, and they need our help to cover the mounting medical bills. Your donation can give Priya a fighting chance at a healthy life.",
    goal: 50000,
    currentAmount: 12000,
    imageUrl: 'https://sdmntpraustraliaeast.oaiusercontent.com/files/00000000-c2d8-61fa-a3de-306097711398/raw?se=2025-09-06T14%3A34%3A40Z&sp=r&sv=2024-08-04&sr=b&scid=b40691b6-5d03-5b2c-bcfa-d6594ac1ff14&skoid=b7fc319f-b93c-4fac-ba5f-14fdc3f9209f&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-06T01%3A40%3A19Z&ske=2025-09-07T01%3A40%3A19Z&sks=b&skv=2024-08-04&sig=SMzysf4UblLtqedbh3vJdx2k8idCsS7KePekloOhOj0%3D',
    imageHint: 'young woman',
    qrCodeUrl:
      'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=kaifnabeel125@oksbi',
  },
  {
    id: '2',
    title: "Support Arun's Dream of Higher Education",
    description:
      "Arun is a brilliant student from a low-income family who has earned a spot at a prestigious university. However, without financial assistance, he won't be able to afford the tuition and living expenses. Let's come together to help Arun pursue his dream and build a brighter future for himself and his community.",
    goal: 25000,
    currentAmount: 18000,
    imageUrl: 'https://sdmntprukwest.oaiusercontent.com/files/00000000-4624-6243-ba3b-61253c3e5f59/raw?se=2025-09-06T14%3A28%3A59Z&sp=r&sv=2024-08-04&sr=b&scid=67575489-9fa1-5a20-86cb-c0bbe97732c9&skoid=b7fc319f-b93c-4fac-ba5f-14fdc3f9209f&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-06T01%3A05%3A39Z&ske=2025-09-07T01%3A05%3A39Z&sks=b&skv=2024-08-04&sig=nGpGJ0Dx0rl7%2Bih0WF55tPgLx17ZoKaGfGSOXZeysJo%3D',
    imageHint: 'male student classroom',
    qrCodeUrl:
      'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=kaifnabeel125@oksbi',
  },
  {
    id: '3',
    title: 'Rebuild a Village Devastated by Floods',
    description:
      'A recent flood has destroyed homes and livelihoods in a remote village, leaving families displaced and without basic necessities. We are raising funds to provide emergency relief, including food, shelter, and medical supplies, and to help the community rebuild their lives from the ground up.',
    goal: 100000,
    currentAmount: 45000,
    imageUrl: 'https://sdmntpraustraliaeast.oaiusercontent.com/files/00000000-7b18-61fa-919f-308fa26535a4/raw?se=2025-09-06T14%3A25%3A46Z&sp=r&sv=2024-08-04&sr=b&scid=887f7665-c764-5d81-826b-cfae97575c93&skoid=b7fc319f-b93c-4fac-ba5f-14fdc3f9209f&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-05T19%3A44%3A40Z&ske=2025-09-06T19%3A44%3A40Z&sks=b&skv=2024-08-04&sig=IZ9JNld/KvydO1R8GiEim7yvqUbqepo6BGQM1WclBQo%3D',
    imageHint: 'disaster relief',
    qrCodeUrl:
      'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=kaifnabeel125@oksbi',
  },
  {
    id: '4',
    title: 'Provide Clean Drinking Water to a Rural School',
    description:
      'Students at a rural school are falling ill due to contaminated water sources. We aim to install a water purification system that will provide safe and clean drinking water for hundreds of children, improving their health and allowing them to focus on their education.',
    goal: 15000,
    currentAmount: 7500,
    imageUrl: 'https://sdmntpraustraliaeast.oaiusercontent.com/files/00000000-495c-61fa-a72d-59394c29f6ea/raw?se=2025-09-06T14%3A36%3A44Z&sp=r&sv=2024-08-04&sr=b&scid=54afd5e1-3795-5f4a-8829-4befc2e94c26&skoid=b7fc319f-b93c-4fac-ba5f-14fdc3f9209f&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-06T08%3A21%3A13Z&ske=2025-09-07T08%3A21%3A13Z&sks=b&skv=2024-08-04&sig=IVzqJE63y4EuSP8jIFQeTVaRy7MiQNjYsfwYuNHk088%3D',
    imageHint: 'children school water',
    qrCodeUrl:
      'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=kaifnabeel125@oksbi',
  },
  {
    id: '5',
    title: 'Old Age Home',
    description:
      'A beloved local animal shelter is on the brink of closure due to a lack of funding. Your contribution will help provide food, medical care, and a safe haven for dozens of abandoned and rescued animals, giving them a second chance at finding a loving home.',
    goal: 30000,
    currentAmount: 22000,
    imageUrl: 'https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-56e0-622f-a006-ff8e862af33a/raw?se=2025-09-06T15%3A13%3A45Z&sp=r&sv=2024-08-04&sr=b&scid=6a3a534a-9d79-5602-b1f7-ed78e518129a&skoid=e9d2f8b1-028a-4cff-8eb1-d0e66fbefcca&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-05T17%3A44%3A05Z&ske=2025-09-06T17%3A44%3A05Z&sks=b&skv=2024-08-04&sig=yEx/CqfWhmQKfBedCWTIZpFr6XR4RUn/lvzl75emBzo%3D',
    imageHint: 'elderly people',
    qrCodeUrl:
      'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=kaifnabeel125@oksbi',
  },
];

export const donationHistory: Donation[] = [];
