# 从 phpMyAdmin 导出数据库时提示未找到 export.php 错误

2015-08-25 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2100/)

在测试的时候从 phpMyAdmin 中导出数据库，却遇到了“can’t find the file at …/phpMyAdmin/export.php“的错误提示。原来是因为服务器上 php.ini 中设置的内存使用限制过小。  
  
刚开始，导出的数据库约为 21MB，遇到此错误提示。因为访问 phpMyAdmin 没有问题，就试了试导出另一个较小的数据库，可以顺利导出。  
  
使用的服务器是 CentOS，就查查看 php.ini 限制的内存使用是多少，

``` text
# cat /etc/php.ini | grep memory_limit
memory_limit = 32M
```

可能 21MB 的数据库执行导出操作需要的内存比较大吧，就试着修改 memory_limit 为 64M（使用了 vim 编辑器）。重起 Apache 服务，

``` text
# service httpd restart
```

再导出那个大的数据库就没有遇到错了。记录备忘。
