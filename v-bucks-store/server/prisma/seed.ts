import {PrismaClient} from '@prisma/client';
const db=new PrismaClient();
const rows=[[800,539],[1000,755],[1500,1061],[2000,1367],[2400,1281],[3200,1557],[4500,2053],[5000,2357],[5600,2785]];
for(const [amount,price] of rows){await db.product.upsert({where:{id:`seed-${amount}`},update:{name:`${amount} V-Bucks`,amount,price,active:true},create:{id:`seed-${amount}`,name:`${amount} V-Bucks`,amount,price}});}
console.log('Seed complete'); await db.$disconnect();