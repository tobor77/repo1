const mysql = require('mysql');
const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'12345678', 
    database: 'webdb'
});
connection.connect();
connection.query('SELECT * FROM tbl1', (err,results) => {console.log('Query results:', results);});
connection.end();