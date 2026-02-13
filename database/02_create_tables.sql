\c newcanadian;

-- table users
CREATE TABLE IF NOT EXISTS users (
    user_id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    user_role VARCHAR(20)
        CHECK (user_role IN ('newcomer', 'volunteer', 'admin'))
        NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP    
);

-- table profile
CREATE TABLE IF NOT EXISTS profiles (
    profile_id BIGSERIAL PRIMARY KEY,
    user_id BIGINT UNIQUE
        REFERENCES users(user_id)
        ON DELETE CASCADE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    age INT,
    gender VARCHAR(50),
    availability TEXT, -- store as day1:startTime-endTime;day2:startTime-endTime   Mon:09:00-11:00;Wed:14:00-16:00  
    language_level VARCHAR(50),
    bio TEXT,
    location VARCHAR(100),
    native_language VARCHAR(50),
    profile_picture_url TEXT
);