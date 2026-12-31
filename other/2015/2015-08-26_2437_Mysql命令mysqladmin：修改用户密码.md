# Mysql命令mysqladmin：修改用户密码

2015-08-26 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2437/)

mysqladmin命令用于修改用户密码。

mysqladmin命令格式：mysqladmin -u 用户名 -p 旧密码 password 新密码

**1) 给root加个密码ab12**  
首先在DOS下进入目录mysql\bin，然后键入以下命令：  
mysqladmin -u root -password ab12  
注：因为开始时root没有密码，所以-p 旧密码一项就可以省略了。

**2) 再将root的密码改为djg345**  
mysqladmin -u root -p ab12 password djg345
