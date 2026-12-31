# CentOS 7 / RHEL 7 systemd 指令

2015-08-27 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2627/)

<a href="http://cnzhx.net/blog/centos-7-released/" rel="noopener noreferrer nofollow" target="_blank">CentOS 7</a> 已经切换到 systemd，系统指令也有所变化。之前用于启动、重启、停止各种服务的 `service` 作为向后兼容的指令还能使用，但是将来可能会消失。同时，`chkconfig` 也改成了 `systemctl` 了。这里列举了一些常用的对应于 `service` 和 `chkconfig` 的新的 `systemctl` 指令。  
  
在目前的 CentOS 7（或 RHEL 7）系统中，依然可以使用 `service` 指令。例如，

``` text
[root@localhost ~]# service network restart
Restarting network (via systemctl):                        [  OK  ]

[root@localhost ~]# service httpd restart
Redirecting to /bin/systemctl restart  httpd.service

[root@localhost ~]# service sshd restart
Redirecting to /bin/systemctl restart  sshd.service
```

但是系统会自动重定向该指令到新的指令 `/bin/systemctl` 来执行，并给出提示。  
  
是时候切换到新的指令格式了，直接使用 `systemctl` 吧。这个指令的意思就是 system contrl。下面是一些常用的例子：  
  
启动服务：

``` text
systemctl start httpd
```

停止服务：

``` text
systemctl stop httpd
```

重启服务（先停止，后启动）：

``` text
systemctl restart httpd
```

重新加载（使用新的配置文件）：

``` text
systemctl reload httpd
```

显示服务状态：

``` text
systemctl status httpd
```

与此同时，之前用于设定系统启动时自动运行某服务的指令 `chkconfig` 也改了，还是用 `systemctl`。

``` text
chkconfig service on
```

改成了，

``` text
systemctl enable httpd
```

``` text
chkconfig service off
```

改成了，

``` text
systemctl disable httpd
```

检查服务状态的

``` text
chkconfig service
```

改成了，

``` text
systemctl is-enabled httpd
```

列举出所有服务的指令，

``` text
chkconfig –list
```

改成了，

``` text
systemctl list-unit-files --type=service
```

以前能指定服务 runlevel 的 –levels 也没有了。  
在开机时启用一个服务——systemctl enable postfix.service  
  
在开机时禁用一个服务——systemctl disable postfix.service  
  
查看服务是否开机启动——systemctl is-enabled postfix.service;echo \$?  
  
查看已启动的服务列表——systemctl list-unit-files\|grep enabled  
  
设置系统默认启动运行级别3——ln -sf /lib/systemd/system/multi-user.target /etc/systemd/system/default.target  
  
设置系统默认启动运行级别5——ln -sf/lib/systemd/system/graphical.target/etc/systemd/system/default.target
