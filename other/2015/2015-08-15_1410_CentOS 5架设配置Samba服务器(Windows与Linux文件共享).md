# CentOS 5架设配置Samba服务器(Windows与Linux文件共享)

2015-08-15 · Windows · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1410/)

Windows与Windows系统之间可以很容易的共享文件。但要Windows与Linux共享文件则需要架设Samba服务器。Samba通 过SMB协议，可以实现Windows与Linux之间的文件共享。这里我们主要介绍如何安装配置Samba服务器以及添加Samba用户。  
  
安装Samba服务器之间，需要关闭SELinux。

### 安装Samba

``` text
yum install cups-libs samba samba-common
```

编辑smb.conf配置文件

``` text
vi /etc/samba/smb.conf
```

请确保在配置文件中的\[globle\]区域看到如下代码，如果没有自行添加。

``` text
[...]
# Backend to store user information in. New installations should
# use either tdbsam or ldapsam. smbpasswd is available for backwards
# compatibility. tdbsam requires no further configuration.

        security = user
        passdb backend = tdbsam
[...]
```

这主要是使Linux系统用户能够登录Samba服务器。  
现在设置开机启动并启动Samba服务器。

``` text
chkconfig --levels 235 smb on
/etc/init.d/smb start
```

### 设置共享文件夹

下面设置的文件夹对所有用户可进入。  
建立文件夹/home/shares/allusers并设置权限。

``` text
mkdir -p /home/shares/allusers
chown -R root:users /home/shares/allusers/
chmod -R ug+rwx,o+rx-w /home/shares/allusers/
```

编辑smb.conf配置文件并在文件末尾增加如下代码：

``` text
vi /etc/samba/smb.conf
```

``` text
[...]
[allusers]
  comment = All Users
  path = /home/shares/allusers
  valid users = @users
  force group = users
  create mask = 0660
  directory mask = 0771
  writable = yes
```

如果你希望所有用户能够通过Samba服务器读写他们自己的根目录，可以在/etc/samba/smb.conf文件增加如下代码（确保你已经注释或删除其它的 \[homes\]区域代码）。

``` text
[...]
[homes]
   comment = Home Directories
   browseable = no
   valid users = %S
   writable = yes
   create mask = 0700
   directory mask = 0700
```

现在重启Samba服务器。

``` text
/etc/init.d/smb restart
```

### 添加Samba用户

第一步我们先增加系统用户tom，如果你想使用已存在的系统用户，可以略过此步。

``` text
useradd tom -m -G users
passwd tom
```

第二步将tom系统用户添加到Samba用户数据库。

``` text
smbpasswd -a tom
```

键入tom的密码（可以与系统密码不同）。  
现在你通过Windows的文件管理器，在文件管理器地址栏输入 \\192.168.1.1(此为服务器的IP)，在跳出的对话框输入tom及tom的密码就可以登录Samba服务器，与Linux系统共享文件了。  
需要了解更多Samba的资料请访问：<a href="http://www.samba.org/" rel="noopener noreferrer nofollow" target="_blank">http://www.samba.org/</a>
