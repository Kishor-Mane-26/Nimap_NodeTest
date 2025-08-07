let mysql = require('mysql2/promise');
require('dotenv').config();

let db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'nimap_test_db'
});

db.getConnection().then(()=>{
    console.log("DB connected sucessfully...");
}).catch((err)=>{
    console.error("DB connection failed",err.message);
})

module.exports = db;