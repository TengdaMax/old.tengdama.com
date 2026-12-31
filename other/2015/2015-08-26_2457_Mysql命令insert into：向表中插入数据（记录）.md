# Mysql命令insert into：向表中插入数据（记录）

2015-08-26 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2457/)

insert into命令用于向表中插入数据。

insert into命令格式：insert into \<表名\> \[(\<字段名1\>\[,..\<字段名n \> \])\] values ( 值1 )\[, ( 值n )\];

例如：往表 MyClass中插入两条记录，这两条记录表示：编号为1的名为Tom的成绩为96.45，编号为2 的名为Joan 的成绩为82.99，编号为3 的名为Wang 的成绩为96.5。  
mysql\> insert into MyClass values(1,'Tom',96.45),(2,'Joan',82.99), (2,'Wang', 96.59);

注意：insert into每次只能向表中插入一条记录。
