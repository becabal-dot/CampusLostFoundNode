const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

module.exports = async function setup() {
    if (process.env.DB_NAME !== 'campus_lost_found_test') {
        throw new Error(
            'Refusing to reset ' + process.env.DB_NAME + ' — tests must use campus_lost_found_test'
        );
    }

    const conn = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        multipleStatements: true
    });

    await conn.query(`
        SET FOREIGN_KEY_CHECKS = 0;
        DROP TABLE IF EXISTS claims;
        DROP TABLE IF EXISTS items;
        DROP TABLE IF EXISTS users;
        SET FOREIGN_KEY_CHECKS = 1;

        CREATE TABLE users (
            id INT NOT NULL AUTO_INCREMENT,
            full_name VARCHAR(100) NOT NULL,
            email VARCHAR(150) NOT NULL,
            password VARCHAR(255) NOT NULL,
            role ENUM('student', 'admin') NOT NULL DEFAULT 'student',
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY users_email_unique (email)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

        CREATE TABLE items (
            id INT NOT NULL AUTO_INCREMENT,
            user_id INT NOT NULL,
            report_type ENUM('lost', 'found') NOT NULL,
            item_name VARCHAR(150) NOT NULL,
            category VARCHAR(100) NOT NULL,
            description TEXT NOT NULL,
            color VARCHAR(50) DEFAULT NULL,
            brand VARCHAR(100) DEFAULT NULL,
            location VARCHAR(150) NOT NULL,
            event_date DATE NOT NULL,
            image VARCHAR(255) DEFAULT NULL,
            status ENUM('pending', 'approved', 'claimed', 'returned', 'rejected')
                NOT NULL DEFAULT 'pending',
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY items_user_id_index (user_id),
            CONSTRAINT items_user_id_fk
                FOREIGN KEY (user_id) REFERENCES users (id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

        CREATE TABLE claims (
            id INT NOT NULL AUTO_INCREMENT,
            item_id INT NOT NULL,
            claimant_id INT NOT NULL,
            verification_answer TEXT NOT NULL,
            status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY claims_item_id_index (item_id),
            KEY claims_claimant_id_index (claimant_id),
            CONSTRAINT claims_item_id_fk
                FOREIGN KEY (item_id) REFERENCES items (id),
            CONSTRAINT claims_claimant_id_fk
                FOREIGN KEY (claimant_id) REFERENCES users (id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
    `);

    const passwordHash = await bcrypt.hash('test-password', 10);

    await conn.query(
        `INSERT INTO users (id, full_name, email, password, role) VALUES
            (1, 'Ana Reyes', 's1@my.cspc.edu.ph', ?, 'student'),
            (2, 'Marco Villanueva', 's2@my.cspc.edu.ph', ?, 'student'),
            (3, 'Liza Bautista', 'admin1@cspc.edu.ph', ?, 'admin'),
            (4, 'Jun Ocampo', 's3@my.cspc.edu.ph', ?, 'student')`,
        [passwordHash, passwordHash, passwordHash, passwordHash]
    );

    await conn.query(
        `INSERT INTO items
            (id, user_id, report_type, item_name, category, description, color, brand, location, event_date, image, status)
         VALUES
            (7, 1, 'found', 'Blue Tumbler', 'Personal Belongings', 'Found near main library desk', 'Blue', 'Hydro', 'Main Library', '2026-12-10', NULL, 'approved'),
            (12, 2, 'lost', 'Black Calculator', 'Electronics', 'Lost during morning class', 'Black', 'Casio', 'IT Building', '2026-12-11', NULL, 'pending')`
    );

    await conn.end();
};