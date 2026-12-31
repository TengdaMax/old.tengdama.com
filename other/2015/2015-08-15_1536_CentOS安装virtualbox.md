# CentOS安装virtualbox

2015-08-15 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1536/)

``` text
cd /etc/yum.repos.d/
wget http://download.virtualbox.org/virtualbox/rpm/rhel/virtualbox.repo
yum install VirtualBox-4.1
yum install make gcc kernel-headers kernel-devel
KERN_DIR=/usr/src/kernels/2.6.32-220.2.1.el6.i686
export KERN_DIR
/etc/init.d/vboxdrv setup
```

说明：2.6.32-220.2.1.el6.i686替换成自己的。
