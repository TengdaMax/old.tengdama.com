# Mysql命令show databases：显示所有数据库

2015-08-26 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2443/)

show databases命令用于显示所有数据库。  
  
show databases命令格式：show databases; （注意：最后有个s）  
  
例如：mysql\> show databases;  
  
注意：为了不在显示的时候乱码，要修改数据库默认编码。以下以GBK编码页面为例进行说明。  
  
1) 修改MYSQL的配置文件：my.ini里面修改default-character-set=gbk  
  
2) 代码运行时修改：

- Java代码：jdbc:mysql://localhost:3306/test?useUnicode=true&characterEncoding=gbk
- PHP代码：header("Content-Type:text/html;charset=gb2312");
- C语言代码：int mysql_set_character_set( MYSQL \* mysql, char \* csname);  
  该函数用于为当前连接设置默认的字符集。字符串csname指定了1个有效的字符集名称。连接校对成为字符集的默认校对。该函数的工作方式与SET NAMES语句类似，但它还能设置mysql- \> charset的值，从而影响了由mysql_real_escape_string() 设置的字符集。
