# Ignoring query to other database

2019-01-10 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/4424/)

今天登陆mysql show databases出现Ignoring query to other database错误，又试了几个命令和sql全部提示Ignoring query to other database错误

最后才发现是连接mysql时没有加-u参数导致的
