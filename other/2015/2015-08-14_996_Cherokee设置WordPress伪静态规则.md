# Cherokee设置WordPress伪静态规则

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/996/)

Cherokke设置wordpress的伪静态需要在后台操作。我们假设你已经添加好wordpress的虚拟主机www.centos.bz，下面我们介绍如何配置wordpress伪静态。  
1、选择创建好的虚拟主机，切换到“行为”，点击“规则管理”，把所有已存在的规则删除，除了默认的。  
2、选择默认规则，切换到“处理程序”，处理程序下拉框选择“转发”，点击“Add New RegEx”增加转发规则，在转发规则对话框中，显示选择“内部”，正则表达式输入^(.+)\$，替换输入index.php。  
3、增加目录规则，网页目录输入“/wp-admin”,切换到处理程序，处理程序选择“列表和发现”。  
4、克隆两次第三步的规则，分别把网页目录更改为/wp-content和/wp-includes。
