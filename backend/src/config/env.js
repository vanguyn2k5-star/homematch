const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

if (!process.env.JWT_SECRET || !process.env.JWT_SECRET.trim()) {
  console.error('FATAL ERROR: Biến môi trường JWT_SECRET chưa được cấu hình. Vui lòng kiểm tra file backend/.env');
  process.exit(1);
}

const nodeEnv = process.env.NODE_ENV || 'development';

module.exports = {
  env: nodeEnv,
  port: process.env.PORT || 5000,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  allowMockAuth: process.env.ALLOW_MOCK_AUTH === 'true' && nodeEnv === 'development',
  jwt: {
    secret: process.env.JWT_SECRET,
    accessExpirationMinutes: parseInt(process.env.JWT_ACCESS_EXPIRATION_MINUTES || '1440', 10),
    refreshExpirationDays: 30,
  },
  payment: {
    bankAccount: process.env.PAYMENT_BANK_ACCOUNT || '000000000000',
    bankName: process.env.PAYMENT_BANK_NAME || 'Ngân hàng Demo (VietQR)',
    bankCode: process.env.PAYMENT_BANK_CODE || 'TCB',
    accountHolder: process.env.PAYMENT_ACCOUNT_HOLDER || 'CONG TY DEMO HOMEMATCH',
  },
  db: {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: parseInt(process.env.DB_PORT || '1433', 10),
    options: {
      encrypt: false,
      trustServerCertificate: true,
    },
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  },
  facebook: {
    appId: process.env.FACEBOOK_APP_ID,
    appSecret: process.env.FACEBOOK_APP_SECRET,
  },
  ai: {
    ollamaUrl: process.env.OLLAMA_URL || 'http://localhost:11434',
    ollamaModel: process.env.OLLAMA_MODEL || 'qwen3:latest',
    timeoutMs: parseInt(process.env.OLLAMA_TIMEOUT_MS || '90000', 10),
  },
};
