const express = require('express');
const path = require('path');
const indexRouter = require('./routes/index');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);

app.use((req, res) => {
  res.status(404).render('error', {
    title: '页面不存在',
    message: '你访问的页面不存在。'
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', {
    title: '服务器错误',
    message: '服务器处理请求时出现错误。'
  });
});

app.listen(PORT, () => {
  console.log(`Weak password checker is running at http://localhost:${PORT}`);
});
