SELECT 'CREATE DATABASE newcanadian'
WHERE NOT EXISTS (
    SELECT FROM pg_database WHERE datname = 'newcanadian'
)\gexec