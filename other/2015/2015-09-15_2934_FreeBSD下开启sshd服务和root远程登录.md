# FreeBSD下开启sshd服务和root远程登录

2015-09-15 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2934/)

编辑/etc/inetd.conf,去掉ssh前的#,保存退出.  
编辑/etc/rc.conf,最后加入:sshd_enable=”yes”即可  
启动sshd服务：#/etc/rc.d/sshd start  
\#netstat -an 检查服务是否启动，22端口有无sshd服务监听。  
编辑/etc/ssh/sshd_config,在末尾加上如下内容：  
  
PermitRootLogin yes \#允许root通过sshd登陆  
  
PermitEmptyPasswords no \#不允许空密码  
  
PasswordAuthentication yes  
重新启动sshd服务:/etc/rc.d/sshd restart。
