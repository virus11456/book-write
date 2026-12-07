const additionalModels = [
  {
    "id": "guihe",
    "name": "龜鶴齊壽",
    "kind": "鳥篆",
    "detail": "花錢拓圖",
    "src": "references/guihe-rubbing.png",
    "glyphs": [
      {
        "name": "龜",
        "src": "references/glyphs/guihe-1.png"
      },
      {
        "name": "鶴",
        "src": "references/glyphs/guihe-2.png"
      },
      {
        "name": "齊",
        "src": "references/glyphs/guihe-3.png"
      },
      {
        "name": "壽",
        "src": "references/glyphs/guihe-4.png"
      }
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Guihe_Qishou_(%E9%BE%9C%E9%B6%B4%E9%BD%8A%E5%A3%BD)_bird-worm_seal_script_coin_charm_-_%E5%90%89%E8%AF%AD%E8%8A%B1%E9%92%B1_(Zsbeike)_02.png"
  },
  {
    "id": "goujian",
    "name": "越王勾踐劍銘",
    "kind": "鳥篆",
    "detail": "劍銘局部摹圖",
    "src": "references/goujian.svg",
    "glyphs": [
      {
        "name": "戉（越）",
        "src": "references/glyphs/goujian-1.png"
      },
      {
        "name": "王",
        "src": "references/glyphs/goujian-2.png"
      },
      {
        "name": "自",
        "src": "references/glyphs/goujian-3.png"
      },
      {
        "name": "乍（作）",
        "src": "references/glyphs/goujian-4.png"
      }
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Deciphering_the_sword.jpg"
  },
  {
    "id": "sq-7",
    "name": "上皇玉虛君",
    "kind": "符籙",
    "lineage": "上清",
    "detail": "上清大洞真經 · 卷二",
    "src": "references/dao/sq-7.png",
    "page": "references/dao/sq-7-page.jpg"
  },
  {
    "id": "sq-12",
    "name": "皇上玉帝君",
    "kind": "符籙",
    "lineage": "上清",
    "detail": "上清大洞真經 · 卷二",
    "src": "references/dao/sq-12.png",
    "page": "references/dao/sq-12-page.jpg"
  },
  {
    "id": "sq-16",
    "name": "上皇先生紫晨君",
    "kind": "符籙",
    "lineage": "上清",
    "detail": "上清大洞真經 · 卷二",
    "src": "references/dao/sq-16.png",
    "page": "references/dao/sq-16-page.jpg"
  },
  {
    "id": "sq-21",
    "name": "太微天帝君",
    "kind": "符籙",
    "lineage": "上清",
    "detail": "上清大洞真經 · 卷二",
    "src": "references/dao/sq-21.png",
    "page": "references/dao/sq-21-page.jpg"
  },
  {
    "id": "zy-7",
    "name": "盟威籙 · 第七頁圖",
    "kind": "符籙",
    "lineage": "正一",
    "detail": "太上三五正一盟威籙 · 卷一",
    "src": "references/dao/zy-7.png",
    "page": "references/dao/zy-7-page.jpg"
  },
  {
    "id": "zy-9",
    "name": "童子十將軍籙",
    "kind": "符籙",
    "lineage": "正一",
    "detail": "太上三五正一盟威籙 · 卷一",
    "src": "references/dao/zy-9.png",
    "page": "references/dao/zy-9-page.jpg"
  },
  {
    "id": "zy-12",
    "name": "盟威籙 · 第十二頁圖",
    "kind": "符籙",
    "lineage": "正一",
    "detail": "太上三五正一盟威籙 · 卷一",
    "src": "references/dao/zy-12.png",
    "page": "references/dao/zy-12-page.jpg"
  },
  {
    "id": "zy-24-right",
    "name": "盟威籙 · 右圖",
    "kind": "符籙",
    "lineage": "正一",
    "detail": "太上三五正一盟威籙 · 卷一",
    "src": "references/dao/zy-24-right.png",
    "page": "references/dao/zy-24-page.jpg"
  },
  {
    "id": "zy-24-left",
    "name": "盟威籙 · 左圖",
    "kind": "符籙",
    "lineage": "正一",
    "detail": "太上三五正一盟威籙 · 卷一",
    "src": "references/dao/zy-24-left.png",
    "page": "references/dao/zy-24-page.jpg"
  },
  {
    "id": "lb-east",
    "name": "東方靈寶符命",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上洞玄靈寶五符序",
    "src": "references/dao/east.svg"
  },
  {
    "id": "lb-south",
    "name": "南方靈寶符命",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上洞玄靈寶五符序",
    "src": "references/dao/south.svg"
  },
  {
    "id": "lb-west",
    "name": "西方靈寶符命",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上洞玄靈寶五符序",
    "src": "references/dao/west.svg"
  },
  {
    "id": "lb-north",
    "name": "北方靈寶符命",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上洞玄靈寶五符序",
    "src": "references/dao/north.svg"
  },
  {
    "id": "lb-center",
    "name": "中央戊己靈寶符命",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上洞玄靈寶五符序",
    "src": "references/dao/center.svg"
  },
  {
    "id": "zhezhiyushi",
    "name": "越王者旨於睗劍銘",
    "kind": "鳥篆",
    "lineage": "",
    "detail": "兩面銘文摹圖",
    "src": "references/bird-more/zhezhiyushi.svg",
    "glyphs": [
      {
        "name": "正面右外",
        "src": "references/glyphs/zhezhiyushi-1.png"
      },
      {
        "name": "正面右內",
        "src": "references/glyphs/zhezhiyushi-2.png"
      },
      {
        "name": "正面左內",
        "src": "references/glyphs/zhezhiyushi-3.png"
      },
      {
        "name": "正面左外",
        "src": "references/glyphs/zhezhiyushi-4.png"
      },
      {
        "name": "背面右起第1字",
        "src": "references/glyphs/zhezhiyushi-5.png"
      },
      {
        "name": "背面右起第2字",
        "src": "references/glyphs/zhezhiyushi-6.png"
      },
      {
        "name": "背面右起第3字",
        "src": "references/glyphs/zhezhiyushi-7.png"
      },
      {
        "name": "背面右起第4字",
        "src": "references/glyphs/zhezhiyushi-8.png"
      }
    ],
    "source": "https://commons.wikimedia.org/wiki/File:%E8%B6%8A%E7%8E%8B%E8%80%85%E6%97%A8%E6%96%BC%E7%9D%97%E5%89%91_%E9%93%AD%E6%96%87_%E8%8B%8F%E5%B7%9E%E5%8D%9A%E7%89%A9%E9%A6%86%E8%97%8F.svg",
    "glyphNote": "正面釋文為兩組「戉王」，背面為「者旨於睗」。單字依摹圖方位標示。"
  },
  {
    "id": "wangziwu",
    "name": "王子午鼎銘",
    "kind": "鳥篆",
    "lineage": "",
    "detail": "M2:32 拓片",
    "src": "references/bird-more/wangzi-wu-rubbing.jpg",
    "glyphs": [
      {
        "name": "隹（殘）",
        "src": "references/glyphs/wangziwu-1.png",
        "position": "右起第1列，第1字"
      },
      {
        "name": "正",
        "src": "references/glyphs/wangziwu-15.png",
        "position": "右起第1列，第2字"
      },
      {
        "name": "月",
        "src": "references/glyphs/wangziwu-29.png",
        "position": "右起第1列，第3字"
      },
      {
        "name": "初",
        "src": "references/glyphs/wangziwu-43.png",
        "position": "右起第1列，第4字"
      },
      {
        "name": "吉",
        "src": "references/glyphs/wangziwu-56.png",
        "position": "右起第1列，第5字"
      },
      {
        "src": "references/glyphs/wangziwu-ding.png",
        "name": "丁",
        "position": "右起第1列，第6字"
      },
      {
        "name": "亥",
        "src": "references/glyphs/wangziwu-2.png",
        "position": "右起第2列，第1字"
      },
      {
        "name": "王",
        "src": "references/glyphs/wangziwu-16.png",
        "position": "右起第2列，第2字"
      },
      {
        "name": "子",
        "src": "references/glyphs/wangziwu-30.png",
        "position": "右起第2列，第3字"
      },
      {
        "name": "午",
        "src": "references/glyphs/wangziwu-44.png",
        "position": "右起第2列，第4字"
      },
      {
        "name": "睪",
        "src": "references/glyphs/wangziwu-57.png",
        "position": "右起第2列，第5字"
      },
      {
        "name": "其",
        "src": "references/glyphs/wangziwu-69.png",
        "position": "右起第2列，第6字"
      },
      {
        "name": "吉",
        "src": "references/glyphs/wangziwu-3.png",
        "position": "右起第3列，第1字"
      },
      {
        "name": "金",
        "src": "references/glyphs/wangziwu-17.png",
        "position": "右起第3列，第2字"
      },
      {
        "name": "自",
        "src": "references/glyphs/wangziwu-31.png",
        "position": "右起第3列，第3字"
      },
      {
        "name": "作",
        "src": "references/glyphs/wangziwu-45.png",
        "position": "右起第3列，第4字"
      },
      {
        "name": "䵼",
        "src": "references/glyphs/wangziwu-58.png",
        "position": "右起第3列，第5字"
      },
      {
        "name": "彝",
        "src": "references/glyphs/wangziwu-70.png",
        "position": "右起第3列，第6字"
      },
      {
        "name": "脀",
        "src": "references/glyphs/wangziwu-4.png",
        "position": "右起第4列，第1字"
      },
      {
        "name": "鼎",
        "src": "references/glyphs/wangziwu-18.png",
        "position": "右起第4列，第2字"
      },
      {
        "name": "用",
        "src": "references/glyphs/wangziwu-32.png",
        "position": "右起第4列，第3字"
      },
      {
        "name": "亯",
        "src": "references/glyphs/wangziwu-46.png",
        "position": "右起第4列，第4字"
      },
      {
        "name": "以",
        "src": "references/glyphs/wangziwu-59.png",
        "position": "右起第4列，第5字"
      },
      {
        "name": "孝",
        "src": "references/glyphs/wangziwu-71.png",
        "position": "右起第4列，第6字"
      },
      {
        "name": "于",
        "src": "references/glyphs/wangziwu-5.png",
        "position": "右起第5列，第1字"
      },
      {
        "name": "我",
        "src": "references/glyphs/wangziwu-19.png",
        "position": "右起第5列，第2字"
      },
      {
        "name": "皇",
        "src": "references/glyphs/wangziwu-33.png",
        "position": "右起第5列，第3字"
      },
      {
        "name": "且",
        "src": "references/glyphs/wangziwu-47.png",
        "position": "右起第5列，第4字"
      },
      {
        "name": "文（殘）",
        "src": "references/glyphs/wangziwu-60.png",
        "position": "右起第5列，第5字"
      },
      {
        "name": "考",
        "src": "references/glyphs/wangziwu-72.png",
        "position": "右起第5列，第6字"
      },
      {
        "name": "用",
        "src": "references/glyphs/wangziwu-6.png",
        "position": "右起第6列，第1字"
      },
      {
        "name": "蘄",
        "src": "references/glyphs/wangziwu-20.png",
        "position": "右起第6列，第2字"
      },
      {
        "name": "眉",
        "src": "references/glyphs/wangziwu-34.png",
        "position": "右起第6列，第3字"
      },
      {
        "name": "壽",
        "src": "references/glyphs/wangziwu-48.png",
        "position": "右起第6列，第4字"
      },
      {
        "name": "𠧪",
        "src": "references/glyphs/wangziwu-61.png",
        "position": "右起第6列，第5字"
      },
      {
        "name": "龔",
        "src": "references/glyphs/wangziwu-73.png",
        "position": "右起第6列，第6字"
      },
      {
        "name": "舒",
        "src": "references/glyphs/wangziwu-7.png",
        "position": "右起第7列，第1字"
      },
      {
        "name": "遲",
        "src": "references/glyphs/wangziwu-21.png",
        "position": "右起第7列，第2字"
      },
      {
        "name": "畏",
        "src": "references/glyphs/wangziwu-35.png",
        "position": "右起第7列，第3字"
      },
      {
        "name": "忌",
        "src": "references/glyphs/wangziwu-49.png",
        "position": "右起第7列，第4字"
      },
      {
        "name": "趩（重文）",
        "src": "references/glyphs/wangziwu-62.png",
        "position": "右起第7列，第5字"
      },
      {
        "name": "敬",
        "src": "references/glyphs/wangziwu-74.png",
        "position": "右起第7列，第6字"
      },
      {
        "name": "氒",
        "src": "references/glyphs/wangziwu-8.png",
        "position": "右起第8列，第1字"
      },
      {
        "name": "盟",
        "src": "references/glyphs/wangziwu-22.png",
        "position": "右起第8列，第2字"
      },
      {
        "name": "祀",
        "src": "references/glyphs/wangziwu-36.png",
        "position": "右起第8列，第3字"
      },
      {
        "name": "永",
        "src": "references/glyphs/wangziwu-50.png",
        "position": "右起第8列，第4字"
      },
      {
        "name": "受",
        "src": "references/glyphs/wangziwu-63.png",
        "position": "右起第8列，第5字"
      },
      {
        "name": "其",
        "src": "references/glyphs/wangziwu-75.png",
        "position": "右起第8列，第6字"
      },
      {
        "name": "福",
        "src": "references/glyphs/wangziwu-9.png",
        "position": "右起第9列，第1字"
      },
      {
        "name": "余",
        "src": "references/glyphs/wangziwu-23.png",
        "position": "右起第9列，第2字"
      },
      {
        "name": "不",
        "src": "references/glyphs/wangziwu-37.png",
        "position": "右起第9列，第3字"
      },
      {
        "name": "畏",
        "src": "references/glyphs/wangziwu-51.png",
        "position": "右起第9列，第4字"
      },
      {
        "name": "不",
        "src": "references/glyphs/wangziwu-64.png",
        "position": "右起第9列，第5字"
      },
      {
        "name": "差",
        "src": "references/glyphs/wangziwu-76.png",
        "position": "右起第9列，第6字"
      },
      {
        "name": "惠",
        "src": "references/glyphs/wangziwu-10.png",
        "position": "右起第10列，第1字"
      },
      {
        "name": "于",
        "src": "references/glyphs/wangziwu-24.png",
        "position": "右起第10列，第2字"
      },
      {
        "name": "政",
        "src": "references/glyphs/wangziwu-38.png",
        "position": "右起第10列，第3字"
      },
      {
        "name": "德",
        "src": "references/glyphs/wangziwu-52.png",
        "position": "右起第10列，第4字"
      },
      {
        "name": "惄",
        "src": "references/glyphs/wangziwu-65.png",
        "position": "右起第10列，第5字"
      },
      {
        "name": "于",
        "src": "references/glyphs/wangziwu-77.png",
        "position": "右起第10列，第6字"
      },
      {
        "name": "威",
        "src": "references/glyphs/wangziwu-11.png",
        "position": "右起第11列，第1字"
      },
      {
        "name": "義",
        "src": "references/glyphs/wangziwu-25.png",
        "position": "右起第11列，第2字"
      },
      {
        "name": "闌（重文）",
        "src": "references/glyphs/wangziwu-39.png",
        "position": "右起第11列，第3字"
      },
      {
        "name": "獸（重文）",
        "src": "references/glyphs/wangziwu-53.png",
        "position": "右起第11列，第4字"
      },
      {
        "name": "令",
        "src": "references/glyphs/wangziwu-66.png",
        "position": "右起第11列，第5字"
      },
      {
        "name": "尹（殘）",
        "src": "references/glyphs/wangziwu-78.png",
        "position": "右起第11列，第6字"
      },
      {
        "name": "子",
        "src": "references/glyphs/wangziwu-12.png",
        "position": "右起第12列，第1字"
      },
      {
        "name": "庚",
        "src": "references/glyphs/wangziwu-26.png",
        "position": "右起第12列，第2字"
      },
      {
        "name": "殹",
        "src": "references/glyphs/wangziwu-40.png",
        "position": "右起第12列，第3字"
      },
      {
        "name": "民",
        "src": "references/glyphs/wangziwu-54.png",
        "position": "右起第12列，第4字"
      },
      {
        "name": "之",
        "src": "references/glyphs/wangziwu-67.png",
        "position": "右起第12列，第5字"
      },
      {
        "name": "所",
        "src": "references/glyphs/wangziwu-79.png",
        "position": "右起第12列，第6字"
      },
      {
        "name": "敬",
        "src": "references/glyphs/wangziwu-13.png",
        "position": "右起第13列，第1字"
      },
      {
        "name": "萬",
        "src": "references/glyphs/wangziwu-27.png",
        "position": "右起第13列，第2字"
      },
      {
        "name": "年",
        "src": "references/glyphs/wangziwu-41.png",
        "position": "右起第13列，第3字"
      },
      {
        "name": "無",
        "src": "references/glyphs/wangziwu-55.png",
        "position": "右起第13列，第4字"
      },
      {
        "name": "諆",
        "src": "references/glyphs/wangziwu-68.png",
        "position": "右起第13列，第5字"
      },
      {
        "name": "子",
        "src": "references/glyphs/wangziwu-80.png",
        "position": "右起第13列，第6字"
      },
      {
        "name": "孫",
        "src": "references/glyphs/wangziwu-14.png",
        "position": "右起第14列，第1字"
      },
      {
        "name": "是",
        "src": "references/glyphs/wangziwu-28.png",
        "position": "右起第14列，第2字"
      },
      {
        "name": "制",
        "src": "references/glyphs/wangziwu-42.png",
        "position": "右起第14列，第3字"
      }
    ],
    "source": "https://www.chnmus.net/sitesources/hnsbwy/page_pc/dzjp/zpjc/qtq/articlef561d2cdd7db42a192638eb2ed3d1ba3.html",
    "glyphNote": "按拓片自右至左分列，依釋文定位；殘損處保留拓痕。"
  },
  {
    "id": "sq-v2-7",
    "name": "青靈陽安元君",
    "kind": "符籙",
    "lineage": "上清",
    "detail": "上清大洞真經卷三 · PDF 第7頁",
    "src": "references/dao-2/sq-v2-7.png",
    "page": "references/dao-2/sq-7-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.01-063.%E6%B4%9E%E7%9C%9F%E9%83%A8%E6%9C%AC%E6%96%87%E9%A1%9E.%E8%8D%92%E4%B8%83.%E4%B8%8A%E6%B8%85%E5%A4%A7%E6%B4%9E%E7%9C%9F%E7%B6%93%E5%8D%B7%E4%B9%8B%E4%B8%89.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "sq-v2-11",
    "name": "皇清洞真道君",
    "kind": "符籙",
    "lineage": "上清",
    "detail": "上清大洞真經卷三 · PDF 第11頁",
    "src": "references/dao-2/sq-v2-11.png",
    "page": "references/dao-2/sq-11-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.01-063.%E6%B4%9E%E7%9C%9F%E9%83%A8%E6%9C%AC%E6%96%87%E9%A1%9E.%E8%8D%92%E4%B8%83.%E4%B8%8A%E6%B8%85%E5%A4%A7%E6%B4%9E%E7%9C%9F%E7%B6%93%E5%8D%B7%E4%B9%8B%E4%B8%89.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "sq-v2-16",
    "name": "高上太素君",
    "kind": "符籙",
    "lineage": "上清",
    "detail": "上清大洞真經卷三 · PDF 第16頁",
    "src": "references/dao-2/sq-v2-16.png",
    "page": "references/dao-2/sq-16-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.01-063.%E6%B4%9E%E7%9C%9F%E9%83%A8%E6%9C%AC%E6%96%87%E9%A1%9E.%E8%8D%92%E4%B8%83.%E4%B8%8A%E6%B8%85%E5%A4%A7%E6%B4%9E%E7%9C%9F%E7%B6%93%E5%8D%B7%E4%B9%8B%E4%B8%89.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "sq-v2-21",
    "name": "大洞真經卷三 · 第二十一頁",
    "kind": "符籙",
    "lineage": "上清",
    "detail": "上清大洞真經卷三 · PDF 第21頁",
    "src": "references/dao-2/sq-v2-21.png",
    "page": "references/dao-2/sq-21-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.01-063.%E6%B4%9E%E7%9C%9F%E9%83%A8%E6%9C%AC%E6%96%87%E9%A1%9E.%E8%8D%92%E4%B8%83.%E4%B8%8A%E6%B8%85%E5%A4%A7%E6%B4%9E%E7%9C%9F%E7%B6%93%E5%8D%B7%E4%B9%8B%E4%B8%89.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "lb-v2-23",
    "name": "九天王長安飛符",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上靈寶五符卷下 · PDF 第23頁",
    "src": "references/dao-2/lb-v2-23.png",
    "page": "references/dao-2/lb-23-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.10-03.%E6%B4%9E%E7%8E%84%E9%83%A8%E7%A5%9E%E7%AC%A6%E9%A1%9E.%E8%A1%A3%E4%B8%89.%E5%A4%AA%E4%B8%8A%E9%9D%88%E5%AF%B6%E4%BA%94%E7%AC%A6%E5%8D%B7%E4%B8%8B.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "lb-v2-24",
    "name": "五符卷下 · 第二十四頁",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上靈寶五符卷下 · PDF 第24頁",
    "src": "references/dao-2/lb-v2-24.png",
    "page": "references/dao-2/lb-24-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.10-03.%E6%B4%9E%E7%8E%84%E9%83%A8%E7%A5%9E%E7%AC%A6%E9%A1%9E.%E8%A1%A3%E4%B8%89.%E5%A4%AA%E4%B8%8A%E9%9D%88%E5%AF%B6%E4%BA%94%E7%AC%A6%E5%8D%B7%E4%B8%8B.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "lb-v2-25",
    "name": "九天太玄陽生符",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上靈寶五符卷下 · PDF 第25頁",
    "src": "references/dao-2/lb-v2-25.png",
    "page": "references/dao-2/lb-25-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.10-03.%E6%B4%9E%E7%8E%84%E9%83%A8%E7%A5%9E%E7%AC%A6%E9%A1%9E.%E8%A1%A3%E4%B8%89.%E5%A4%AA%E4%B8%8A%E9%9D%88%E5%AF%B6%E4%BA%94%E7%AC%A6%E5%8D%B7%E4%B8%8B.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "lb-v2-26",
    "name": "三天太玄陽生符",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上靈寶五符卷下 · PDF 第26頁",
    "src": "references/dao-2/lb-v2-26.png",
    "page": "references/dao-2/lb-26-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.10-03.%E6%B4%9E%E7%8E%84%E9%83%A8%E7%A5%9E%E7%AC%A6%E9%A1%9E.%E8%A1%A3%E4%B8%89.%E5%A4%AA%E4%B8%8A%E9%9D%88%E5%AF%B6%E4%BA%94%E7%AC%A6%E5%8D%B7%E4%B8%8B.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "lb-v2-26-yin",
    "name": "三天太玄陰生符",
    "kind": "符籙",
    "lineage": "靈寶",
    "detail": "太上靈寶五符卷下 · PDF 第26頁",
    "src": "references/dao-2/lb-v2-26-yin.png",
    "page": "references/dao-2/lb-26-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.10-03.%E6%B4%9E%E7%8E%84%E9%83%A8%E7%A5%9E%E7%AC%A6%E9%A1%9E.%E8%A1%A3%E4%B8%89.%E5%A4%AA%E4%B8%8A%E9%9D%88%E5%AF%B6%E4%BA%94%E7%AC%A6%E5%8D%B7%E4%B8%8B.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "zy-v2-24",
    "name": "盟威法籙 · 第二十四頁",
    "kind": "符籙",
    "lineage": "正一",
    "detail": "太上正一盟威法籙 · PDF 第24頁",
    "src": "references/dao-2/zy-v2-24.png",
    "page": "references/dao-2/zy-24-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.25A-17.%E6%AD%A3%E4%B8%80%E9%83%A8.%E9%80%90%E4%B8%83.%E5%A4%AA%E4%B8%8A%E6%AD%A3%E4%B8%80%E7%9B%9F%E5%A8%81%E6%B3%95%E7%B1%99.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "zy-v2-26",
    "name": "盟威法籙 · 第二十六頁",
    "kind": "符籙",
    "lineage": "正一",
    "detail": "太上正一盟威法籙 · PDF 第26頁",
    "src": "references/dao-2/zy-v2-26.png",
    "page": "references/dao-2/zy-26-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.25A-17.%E6%AD%A3%E4%B8%80%E9%83%A8.%E9%80%90%E4%B8%83.%E5%A4%AA%E4%B8%8A%E6%AD%A3%E4%B8%80%E7%9B%9F%E5%A8%81%E6%B3%95%E7%B1%99.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "zy-v2-37",
    "name": "盟威法籙 · 第三十七頁",
    "kind": "符籙",
    "lineage": "正一",
    "detail": "太上正一盟威法籙 · PDF 第37頁",
    "src": "references/dao-2/zy-v2-37.png",
    "page": "references/dao-2/zy-37-original.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E7%B5%B1%E9%81%93%E8%97%8F.25A-17.%E6%AD%A3%E4%B8%80%E9%83%A8.%E9%80%90%E4%B8%83.%E5%A4%AA%E4%B8%8A%E6%AD%A3%E4%B8%80%E7%9B%9F%E5%A8%81%E6%B3%95%E7%B1%99.%E6%98%8E%E6%AD%A3%E7%B5%B1%E5%8D%81%E5%B9%B4%E5%85%A7%E5%BA%9C%E5%88%8A%E6%9C%AC.pdf"
  },
  {
    "id": "zhang-yuan",
    "name": "張爰私印",
    "kind": "鳥篆",
    "detail": "方巖刻・鳥蟲篆朱文印",
    "src": "references/birds-2/zhang-yuan-seal.png",
    "page": "references/birds-2/zhang-yuan-original.jpg",
    "source": "https://digitalarchive.npm.gov.tw/Collection/Detail/24998?dep=U",
    "credit": "「張爰私印」象牙印。國立故宮博物院，台北，CC BY 4.0 @ www.npm.gov.tw",
    "note": "方巖刻四字陽文。左上「私」與右上「張」的筆畫相鄰，可比較兩字內外的留白。 練習層從館方照片 A1D000129N000000000PAC 裁出 349 × 352 像素的印面，略調對比並水平鏡像為鈐印方向。先讀右列、再讀左列，皆由上而下；單字保留相鄰筆畫邊緣的印材紋理。",
    "glyphs": [
      {
        "name": "張",
        "src": "references/birds-2/zhang-yuan-1.png"
      },
      {
        "name": "爰",
        "src": "references/birds-2/zhang-yuan-2.png"
      },
      {
        "name": "私",
        "src": "references/birds-2/zhang-yuan-3.png"
      },
      {
        "name": "印",
        "src": "references/birds-2/zhang-yuan-4.png"
      }
    ]
  },
  {
    "id": "daqian-jushi",
    "name": "大千居士",
    "kind": "鳥篆",
    "detail": "方巖刻・鳥蟲篆朱文印",
    "src": "references/birds-2/daqian-jushi-seal.png",
    "page": "references/birds-2/daqian-jushi-original.jpg",
    "source": "https://digitalarchive.npm.gov.tw/Collection/Detail/24991?dep=U",
    "credit": "「大千居士」象牙印。國立故宮博物院，台北，CC BY 4.0 @ www.npm.gov.tw",
    "note": "方巖於 1948 年所刻，邊款稱「大千居士龍角印」。朱文線條細，注意折返的間距。 練習層從館方照片 A1D000122N000000000PAD 裁出 157 × 154 像素的印面，略調對比並水平鏡像為鈐印方向。先讀右列、再讀左列，皆由上而下；單字保留相鄰筆畫邊緣的印材紋理。",
    "glyphs": [
      {
        "name": "大",
        "src": "references/birds-2/daqian-jushi-1.png"
      },
      {
        "name": "千",
        "src": "references/birds-2/daqian-jushi-2.png"
      },
      {
        "name": "居",
        "src": "references/birds-2/daqian-jushi-3.png"
      },
      {
        "name": "士",
        "src": "references/birds-2/daqian-jushi-4.png"
      }
    ]
  },
  {
    "id": "moye-jingshe",
    "name": "摩耶精舍",
    "kind": "鳥篆",
    "detail": "王壯為刻・類鳥蟲篆朱文印",
    "src": "references/birds-2/moye-jingshe-seal.png",
    "page": "references/birds-2/moye-jingshe-original.jpg",
    "source": "https://digitalarchive.npm.gov.tw/Collection/Detail/24978?dep=U",
    "credit": "壽山石「摩耶精舍」印。國立故宮博物院，台北，CC BY 4.0 @ www.npm.gov.tw",
    "note": "王壯為於 1978 年為張大千治印。館方著錄為「類鳥蟲篆體」。可比較四字如何以盤曲線條填滿方形。 練習層從館方照片 A1C000337N000000000PAE 裁出 216 × 205 像素的印面，略調對比並水平鏡像為鈐印方向。先讀右列、再讀左列，皆由上而下；單字保留相鄰筆畫邊緣的印材紋理。",
    "glyphs": [
      {
        "name": "摩",
        "src": "references/birds-2/moye-jingshe-1.png"
      },
      {
        "name": "耶",
        "src": "references/birds-2/moye-jingshe-2.png"
      },
      {
        "name": "精",
        "src": "references/birds-2/moye-jingshe-3.png"
      },
      {
        "name": "舍",
        "src": "references/birds-2/moye-jingshe-4.png"
      }
    ]
  }
];
