# error while loading shared libraries: libmysqlclient.so.15: cannot open shared

2015-08-15 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1349/)

今天编译安装LAMP，运行mysql命令时出现error while loading shared libraries: libmysqlclient.so.15: cannot open shared object file，在其它机子上安装又没问题，不明白这次有问题。下面是解决方法。  
首先确定 libmysqlclient.so.15确实存在，出现这种错误可能是没有装载上。通过下列方法解决。  
通过ldconfig注册即可  
ldconfig /usr/local/mysql/lib/mysql/libmysqlclient.so.15
