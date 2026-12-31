# python optparse模块源码解析

2015-08-15 · 编程开发 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1300/)

## 功能介绍

python的optparse模块用来解析命令行参数。支持多种参数数据类型，如字符串，布尔，常数等;能自动生成帮助与usage等信息。

## 环境介绍

我们在如下环境来分析optparse模块源码：  
系统：CentOS-7  
Python版本：2.7.5

## 场景描述

使用官方使用的例子来进行分析：

``` text
from optparse import OptionParser
parser = OptionParser()
parser.add_option("-f", "--file", dest="filename",
                  help="write report to FILE", metavar="FILE")
parser.add_option("-q", "--quiet",
                  action="store_false", dest="verbose", default=True,
                  help="don't print status messages to stdout")

(options, args) = parser.parse_args()
```

## 总体分析

optparse模块总体设计比较清晰，首先实例化OptionParser,parser = OptionParser()，实例化中主要是初始化相关选项的实例属性，如短选项self.\_short_opt，长选项 self.\_long_opt;接着通过parser实例的add_option方法来注册将要获取的命令行选项，主要涉及选项名称，默认值，参数数据类 型，方便下一步的解析操作对命令行参数进行必要的检测;最后是调用parser的parse_args方法通过上一步add_option注册的选项来检 测命令行参数是否合法，并且返回选项名及其值的字典，这样就可以通过选项名来获取值。
