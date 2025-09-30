const mysql = require('mysql2');

const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Xacutaora123@',
    database:'doan3backend',
    multipleStatements: true
});

connection.connect((err) => {
    if(err){
        console.log("Connect thất bại"+err.message)
    }
    console.log('Connect thành công')
})

module.exports = connection;