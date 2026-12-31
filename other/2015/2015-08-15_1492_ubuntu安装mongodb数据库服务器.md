# ubuntu安装mongodb数据库服务器

2015-08-15 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1492/)

**1、mongodb安装**

``` text
sudo apt-key adv --keyserver keyserver.ubuntu.com --recv 7F0CEB10
sudo echo "deb http://downloads-distro.mongodb.org/repo/ubuntu-upstart dist 10gen" > /etc/apt/sources.list.d/10gen.list
sudo apt-get update
sudo apt-get install mongodb-10gen
```

**2、mongodb管理**

``` text
启动：sudo /etc/init.d/mongodb start
关闭：sudo /etc/init.d/mongodb stop
```
