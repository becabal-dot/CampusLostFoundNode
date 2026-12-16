

require('dotenv').config();

const mysql = require('mysql2/promise');

const isProduction = process.env.NODE_ENV === 'production';

if (isProduction) {
    const requiredVariables = [
        'DB_HOST',
        'DB_USER',
        'DB_PASSWORD',
        'DB_NAME'
    ];

    const missingVariables = requiredVariables.filter(
        (variable) => !process.env[variable]
    );

    if (missingVariables.length > 0) {
        throw new Error(
            `Missing production database variables: ${missingVariables.join(', ')}`
        );
    }
}

const pool = mysql.createPool({
feature/ui-improvements
    host: process.env.DB_HOST || (isProduction ? undefined : 'localhost'),
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || (isProduction ? undefined : 'root'),
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || (isProduction ? undefined : 'campus_lost_found'),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ...(process.env.DB_SSL === 'true' && {
        ssl: {
            rejectUnauthorized: true
        }
    })

    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: process.env.DB_SSL === 'true' ? {} : undefined
main
});

module.exports = pool;
