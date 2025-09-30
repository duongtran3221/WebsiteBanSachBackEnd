const express = require('express');
const app = express();
const cors = require('cors');


const corsOptions = {
  origin: ['http://localhost:3001', 'http://localhost:3002','http://localhost:8081'],
  credentials: true,
  optionsSuccessStatus: 200
};


app.use(cors(corsOptions));
app.use(express.json());

const theloaiRouter = require('./app/routers/theloai');
const tacgiaRouter = require('./app/routers/tacgia');
const nxbRouter = require('./app/routers/nhaxuatban');
const sachRouter = require('./app/routers/sach');
const nguoidungRouter = require('./app/routers/nguoidung');
const donhangRouter = require('./app/routers/donhang');
const danhgiaRouter = require('./app/routers/danhgia');
const uploadRouter = require('./app/routers/upload');
const giohangRouter = require('./app/routers/giohang');
const thongkeRouter = require('./app/routers/thongke');


app.use('/', theloaiRouter);
app.use('/', tacgiaRouter);
app.use('/', nxbRouter);
app.use('/', sachRouter);
app.use('/', nguoidungRouter);
app.use('/', donhangRouter);
app.use('/', danhgiaRouter);
app.use('/', uploadRouter);
app.use('/', giohangRouter);
app.use('/', thongkeRouter);


app.use('/images', express.static('D:/uploads'));


app.use((req, res, next) => {
  res.status(404).send('Not Found');
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Server Error');
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy trên port ${PORT}`);
});