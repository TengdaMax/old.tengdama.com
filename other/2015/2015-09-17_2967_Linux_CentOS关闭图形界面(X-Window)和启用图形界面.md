# Linux/CentOS关闭图形界面(X-Window)和启用图形界面

2015-09-17 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2967/)

1.在图像界面关闭X-Window:

shell中运行 init 3 进入文本模式,同时会关闭相关的服务(Xserver 肯定关闭),应该会给你的主机提升点性能

2.如果你想一开机后不进入X Window:

编辑 /etc/inittab,找到 id:5:initdefault:改成 id:3:initdefault

3.在文本模式打开图形界面（X Window）:

在shell中输入：startx 或者 init 5

4.Linux操作系统有六种不同的运行级，在不同的运行级下，系统有着不同的状态，这六种运行级分别为： 　　0：停机(记住不要把initdefault 设置为0，因为这样会使Linux无法启动 ) 　　1：单用户模式，就像Win9X下的安全模式。 　　2：多用户，但是没有 NFS 。 　　3：完全多用户模式，标准的运行级。#就是我们要进入的标准Console字符界面模式 　　4：一般不用，在一些特殊情况下可以用它来做一些事情。 　　5：X11，即进到 X-window 系统。 　　6：重新启动
