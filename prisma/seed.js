import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.createMany({
        data: [
  {
    nome: "Strogonoff de Frango",
    descricao: "Frango em cubos com molho cremoso e champignon",
    category: "Prato Principal",
    preco: 34.90,
  },
  {
    nome: "Coxinha",
    descricao: "Massa crocante recheada com frango",
    category: "Salgado",
    preco: 7.50,
  },
  {
    nome: "Pastel de Carne",
    descricao: "Pastel frito recheado com carne moída temperada",
    category: "Salgado",
    preco: 9.00,
  },
  {
    nome: "Açaí na Tigela",
    descricao: "Açaí com banana, granola e mel",
    category: "Sobremesa",
    preco: 22.00,
  },
  {
    nome: "Suco Natural de Laranja",
    descricao: "Suco feito na hora, sem açúcar",
    category: "Bebida",
    preco: 8.00,
  },
]
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });