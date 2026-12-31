# 使用jailkit chroot更改ssh用户根目录

2015-08-14 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1145/)

### 安装jailkit

``` text
cd /tmp
wget http://olivier.sessink.nl/jailkit/jailkit-2.16.tar.gz
tar xzf jailkit-2.16.tar.gz
cd jailkit-2.16
./configure
make
make install
cp extra/jailkit /etc/init.d/jailkit
chmod u+x /etc/init.d/jailkit
chkconfig jailkit on
```

### 初始化chroot环境

``` text
jk_init -v -j /home/chroot sftp scp jk_lsh netutils extendedshell
service jailkit start
```

### 新建www.centos.bz用户

``` text
useradd www.centos.bz -m
echo www.centos.bz:password | chpasswd
```

### chroot用户

``` text
jk_jailuser -m -n -j /home/chroot --shell=/bin/bash www.centos.bz
```

关于jailkit更详细的介绍请到：<a href="http://olivier.sessink.nl/jailkit/" rel="noopener noreferrer nofollow" target="_blank">http://olivier.sessink.nl/jailkit/</a>
