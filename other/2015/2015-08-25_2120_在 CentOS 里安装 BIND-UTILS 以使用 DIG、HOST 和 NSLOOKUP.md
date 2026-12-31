# 在 CentOS 里安装 BIND-UTILS 以使用 DIG、HOST 和 NSLOOKUP

2015-08-25 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2120/)

这是一个非常小白的安装记录。想用一下 dig 指令来进行域名设置的查询，结果 CentOS 提示没有此指令，然后想当然的以为就需要安装 DIG 软件包，可是查了查才知道实际上 dig、host、nslookup 这几个指令都在 bind-utils 软件包里面。  
  
安装 bind-utils 倒是极简单，直接 yum 安装即可，

``` text
yum install bind-utils
```

然后相应的简单查询就可以直接输入指令，

``` text
dig cnzhx.net
host cnzhx.net
nslookup cnzhx.net
```
