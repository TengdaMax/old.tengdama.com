# centos安装vmware tools

2019-01-05 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/4206/)

``` text
umount /dev/sr0 # 默认挂载到: /run/media/username/VMware Tools
```

``` text
sudo mount -o ro /dev/sr0 /mnt # -o ro 只读方式挂载, sr0是第一个光驱
```

``` text
cd /mnt && cp VM*.tar.gz ~/ && cd ~ # 复制安装包到用户家目录
```

``` text
tar xzvf VM*.tar.gz && cd vm* # 解压安装包并进入目录
```

``` text
sudo ./vmware-install.pl # 输入密码后一路回车 可能会需要编译工具包
```

``` text
shutdown -r now
```
