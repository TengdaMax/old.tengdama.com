# serious errors were found while checking the disk drive for /boot

2016-03-12 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/3991/)

其实去看看/etc/fstab这个文件就会发现问题所在，因为这个多出来的分区没有在这里记录或者记录是错误的，用blkid查看各分区的uuid，然后在fstab里面把信息调整正确后，然后再重新启动系统后，运行命令

sudo update-grub2，会扫描系统中的各分区信息，然后运行sudo grub-install /dev/sda。

最后自己调整一下启动顺序。
