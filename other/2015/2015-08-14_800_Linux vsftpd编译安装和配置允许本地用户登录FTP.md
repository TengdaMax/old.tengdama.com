# Linux vsftpd编译安装和配置允许本地用户登录FTP

2015-08-14 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/800/)

原文地址:https://www.centos.bz/2011/09/linux-vsftpd-compile-install-allow-localuser-loginftp/  
  
vsftpd是一款在Linux发行版中最受推崇的FTP服务器程序。特点是小巧轻快，安全易用。下面我们一步一步介绍如何编译安装vsftpd和配置。  
1、下载vsftpd源码

``` text
wget https://security.appspot.com/downloads/vsftpd-2.3.4.tar.gz
```

2、编译vsftpd源码  
64位的系统编译之前先要执行cp /lib64/libcap.so.1 /lib/libcap.so.1命令：

``` text
tar xzvf vsftpd-2.3.4.tar.gz
cd vsftpd-2.3.4
make
make install
```

3、配置vsftpd

``` text
cp vsftpd.conf /etc
cp RedHat/vsftpd.pam /etc/pam.d/ftp
sed i 's/anonymous_enable/#anonymous_enable=YES/g' /etc/vsftpd.conf
sed i 's/#local_enable=YES/local_enable=YES/g' /etc/vsftpd.conf
sed i 's/#write_enable=YES/write_enable=YES/g' /etc/vsftpd.conf
sed i 's/#local_umask=022/local_umask=022/g' /etc/vsftpd.conf
sed i 's/#chroot_local_user=YES/chroot_local_user=YES/g' /etc/vsftpd.conf
```

4、启动vsftpd并设置开机启动

``` text
/usr/local/sbin/vsftpd &
sed -i '$a\/usr/local/sbin/vsftpd &' /etc/rc.d/rc.local
```

5、添加FTP用户(用户名：ftpuser ftp根目录/home/wwwroot/ftpuser)

``` text
useradd -d /home/wwwroot/ftpuser -g ftp -s /sbin/nologin ftpuser
```
