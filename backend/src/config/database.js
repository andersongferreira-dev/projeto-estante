import { Sequelize } from 'sequelize';

// As configurações vêm de variáveis de ambiente (.env ou painel do Render).
const usarSsl = process.env.DB_SSL === 'true';

// No Render, o certificado do Aiven (ca.pem) fica numa variável de ambiente.
// Se as quebras de linha virarem "\n", aqui elas voltam ao normal.
const certificado = (process.env.DB_CA_CERT || '').replace(/\\n/g, '\n');

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: 'mysql',
    logging: false,
    dialectOptions: usarSsl
      ? { ssl: certificado ? { ca: certificado } : {} }
      : { allowPublicKeyRetrieval: true },
  },
);
