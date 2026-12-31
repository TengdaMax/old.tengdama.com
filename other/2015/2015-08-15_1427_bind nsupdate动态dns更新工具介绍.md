# bind nsupdate动态dns更新工具介绍

2015-08-15 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1427/)

nsupdate是一个动态DNS更新工具.可以向DNS服务器提交更新记录的请求.它可以从区文件中添加或删除资源记录,而不需要手动进行编辑区文件.  
下面是使用方法：

nsupdate \[ -d \] \[ \[ -y keyname:secret \] \[ -k keyfile \] \] \[ -v \]  
\[ filename \]

-d 调试模式.

-k 从keyfile文件中读取密钥信息.

-y keyname是密钥的名称,secret是以base64编码的密钥.

-v 使用TCP协议进行nsupdate.默认是使用UDP协议.

输入格式:  
nsupdate可以从终端或文件中读取命令.每个命令一行.一个空行或一个"send"命令,则会将先前  
输入的命令发送到DNS服务器上.

命令格式:  
server servername \[ port \]  
发送请求到servername服务器的port端口.如果不指定servername,nsupdate将把请求发送给  
当前去的主DNS服务器.  
如:  
\> server 192.168.0.1 53

local address \[ port \]  
发送nsupdate请求时,使用的本地地址和端口.

zone zonename  
指定需要更新的区名.

class classname  
指定默认类别.默认的类别是IN.

key name secret  
指定所有更新使用的密钥.

prereq nxdomain domain-name  
要求domain-name中不存在任何资源记录.

prereq yxdomain domain-name  
要求domain-name存在,并且至少包含有一条记录.

prereq nxrrset domain-name \[ class \] type  
要求domain-name中没有指定类别的资源记录.

prereq yxrrset domain-name \[ class \] type  
要求存在一条指定的资源记录.类别和domain-name必须存在.

update delete domain-name \[ ttl \] \[ class \] \[ type \[ data... \] \]  
删除domain-name的资源记录.如果指定了type和data,仅删除匹配的记录.

update add domain-name ttl \[ class \] type data...  
添加一条资源记录.

show  
显示自send命令后,所有的要求信息和更新请求.

send  
将要求信息和更新请求发送到DNS服务器.等同于输入一个空行.

nsupdate示例:  
\# nsupdate  
\> server 127.0.0.1  
\> update delete www.centos.bz A  
\>  
\> update add www.centos.bz 80000 IN A 192.168.0.2  
\> update add 2.0.168.192.in-addr.arpa 80000 PTR A www.centos.bz  
\> send  
\> quit
