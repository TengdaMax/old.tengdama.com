# linux中vsftp设置用户默认ftp目录的例子

2015-09-02 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2880/)

vsftp是一款很不错的ftp软件了，下面我们一起来学习一下关于 vsftp怎么使用命令来更改用户的ftp目录吧。  
  
修改vsftp默认用户访问目录在配置文件目录 /etc/vsftpd/下的 vsftpd.conf文件中。  
  
找到并打开/etc/vsftpd/vsftpd.conf, 设置添加以下代码：

|                                      |     |
|--------------------------------------|-----|
| 代码如下                             |     |
| 1.local_root=/home/xxf/www.111cn.net |     |

那么ftp用户访问的默认目录就是（www.111cn.net）这个目录了。  
  
ftp用户访问的默认目录设置好了， 还可以单独设置这个目录的访问权限如（777,755等权限）， 方法请参考文章： vsftp 设置ftp用户访问目录权限的命令  
  
注意设置好了需要重启vsftp服务器：

|                          |     |
|--------------------------|-----|
| 代码如下                 |     |
| 1.service vsftpd restart |     |

重启后你再在客户端连接看看是不是指定的目录呀。
