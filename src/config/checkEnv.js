require('dotenv').config();

const requiredEnvVariables = [
  'PORT',
  'MONGODB_URI',
  'JWT_SECRET'
];

const missingEnvVariables = requiredEnvVariables.filter(
  (envVar) => !process.env[envVar]
);

if (missingEnvVariables.length > 0) {
  console.error('❌ Missing required environment variables:');
  missingEnvVariables.forEach((env) => console.error(`- ${env}`));
  process.exit(1); // stop the app
}

console.log('✅ All required environment variables are set.');

module.exports = {
  PORT: process.env.PORT,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET
};