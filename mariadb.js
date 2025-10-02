const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    //timezone: 'Asia/Seoul',
    database: 'Youtube',
    dateStrings: true
});

module.exports = connection;