# SecureCRT上传下载文件教程(Zmodem使用教程)

2015-08-24 · 工具与杂记 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1972/)

SecureCRT是一个仿真终端连接工具。它可以方便的连接SSH服务器，远程管理Linux。同时，它还能使用多种协议方便的上传下载文件。其中Zmodem是SecureCRT支持比较好的一种古老的上传下载协议。  
  
要使用Zmodem上传下载，必须要在Linux中安装相应的软件。否则SecureCRT无法正常上传或下载。在CentOS与Debian中，这个软件的名字叫“lrzsz”。下面将介绍其安装与使用方法。

### 安装lrzsz（zmodem）

**对于CentOS系统：**

``` text
[root@www ~]# yum install lrzsz
```

**对于debian系统：**

``` text
[root@www ~]#apt-get install lrzsz
```

安装完成后就可以使用SecureCRT的zmodem功能了。

### 使用方法

**上传文件时，**只需先cd至SSH的目标目录，然后使用鼠标将欲上传的文件拖放到SecureCRT窗口中，选择“发送Zmodem”即可。  
  
**下载文件时，**需要在SSH中执行：

``` text
[root@www ~]# sz filename
```

即可将文件下载至downloads目录。downloads目录的位置可以在SecureCRT的会话选项中设置
