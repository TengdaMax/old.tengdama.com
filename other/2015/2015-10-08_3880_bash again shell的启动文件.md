# bash again shell的启动文件

2015-10-08 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/3880/)

1.登录设立shell

/etc/profile:shell 首先执行/etc/profile中的命令，超级用户可以为整个系统的用户建立默认配置

~/.bash_profile,~/.bash_login,~/.profile:然后社shell执行这三个文件中找到的第一个，可以在该文件中为具体用户建立配置。

～/.bash_logout:退出时执行

2.交互式非登录shell：该类社shell继承登录shell的所有配置并执行以下文件

/etc/bashrc:由~/.bashrc调用，可以在此建立全系统配置。

~/.bashrc:然后运行该文件，可以在此为具体shell建立配置。.bash_profile通常也会调用该文件

3.非交互式shell（运行shell脚本的shell）

不执行初始化文件，从登录shell处继承配置。

可以在/etc/profile或者 ～/bash_profile中用ulimit -n 8192类似方法改变进程能打开的最大文件数
