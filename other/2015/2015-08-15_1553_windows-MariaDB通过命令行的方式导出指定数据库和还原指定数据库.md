# windows-MariaDB通过命令行的方式导出指定数据库和还原指定数据库

2015-08-15 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1553/)

一：在MariaDB的安装目录下找到bin目录，然后执行如下命令便可导出指定数据库的SQL文件了：  
  
二：先进入到MariaDB的bin目录  
  
三：执行导出命令，如下：

``` text
mysqldump -h127.0.0.1 -uroot -proot pm >D:/201503201410pm.sql
```

四：执行还原命令，如下：

``` text
mysql -h127.0.0.1 -uroot -proot -f pm <D:/201503201410pm.sql --default-character-set=gbk
```

五：对上面命令的解释：  
  
MariaDB的用户名为：root，密码为：root，数据库名称为：pm，导出路径为：D:/201503201410pm.sql
