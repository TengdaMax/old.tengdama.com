# Mysql命令drop table：删除数据表

2015-08-26 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2455/)

drop table命令用于删除数据表。

drop table命令格式：drop table \<表名\>;

例如，删除表名为 MyClass 的表：  
mysql\> drop table MyClass;

DROP TABLE用于删除一个或多个表。您必须有每个表的DROP权限。所有的表数据和表定义会被取消，所以使用本语句要小心！

注意：对于一个带分区的表，DROP TABLE会永久性地取消表定义，取消各分区，并取消储存在这些分区中的所有数据。DROP TABLE还会取消与被取消的表有关联的分区定义（.par）文件。

对与不存在的表，使用IF EXISTS用于防止错误发生。当使用IF EXISTS时，对于每个不存在的表，会生成一个NOTE（警告）。

RESTRICT和CASCADE可以使分区更容易。目前，RESTRICT和CASCADE不起作用。
