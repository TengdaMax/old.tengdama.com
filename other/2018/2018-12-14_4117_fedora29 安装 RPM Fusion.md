# fedora29 安装 RPM Fusion

2018-12-14 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/4117/)

``` text
wget https://download1.rpmfusion.org/free/fedora/rpmfusion-free-release-29.noarch.rpm # 开源
```

``` text
rpm -ivh rpmfusion-free-release-29.noarch.rpm
```

``` text
wget https://download1.rpmfusion.org/nonfree/fedora/rpmfusion-nonfree-release-29.noarch.rpm # 无线网卡驱动
```

``` text
rpm -ivh rpmfusion-nonfree-release-29.noarch.rpm
```

``` text
dnf clean all
```

``` text
dnf makecache
```
