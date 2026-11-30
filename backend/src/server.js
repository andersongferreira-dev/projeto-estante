import { app } from './app.js';
import { sequelize } from './config/database.js';

const PORT = process.env.PORT;

try {
  await sequelize.authenticate();
  await sequelize.sync({  alter: true});
  console.log('Banco de dados conectado.');
  app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
} catch (erro) {
  console.error('Não foi possível conectar ao banco:', erro.message);
  process.exit(1);
}
