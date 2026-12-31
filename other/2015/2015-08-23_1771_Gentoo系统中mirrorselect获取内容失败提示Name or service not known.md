# Gentoo系统中mirrorselect获取内容失败提示Name or service not known

2015-08-23 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1771/)

Gentoo的mirrorselect 提示"Name or service not known"  
通过报错信息可以分析是访问的域名无法解析识别，因此可以对服务器的DNS设置进行调整。

解决方案：

备份原来的DNS配置文件/etc/resolv.conf。  
cp -a /etc/resolv.conf /etc/resolve.conf.bak

修改DNS服务器为223.5.5.5和223.6.6.6。  
(1) vi /etc/resolv.conf  
(2) 按i键进入编辑模式，移动光标至原来的nameserver设置的DNS服务器的地址，将其修改为223.5.5.5和223.6.6.6
