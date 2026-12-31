# vmware 克隆centos6后网卡变eth2

2019-01-02 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/4133/)

``` text
vim /etc/sysconfig/network-scripts/ifcfg-eth0
# 删除 HWADDR 和 UUID 行
```

``` text
rm -f /etc/udev/rules.d/*
```

``` text
reboot
```
