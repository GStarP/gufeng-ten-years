#!/usr/bin/env python3
import csv
import json
from pathlib import Path


DATA_DIR = Path(__file__).resolve().parent
OUT_JSON = DATA_DIR / "gufeng_songs_2008_2018.json"
OUT_CSV = DATA_DIR / "gufeng_songs_2008_2018.csv"


WIKI_DONGZHEN = "https://zh.wikipedia.org/wiki/%E8%91%A3%E8%B4%9E"
WIKI_HETU = "https://zh.wikipedia.org/wiki/%E6%B2%B3%E5%9B%BE_%28%E6%AD%8C%E6%89%8B%29"
WIKI_YINLIN = "https://zh.wikipedia.org/wiki/%E9%93%B6%E4%B8%B4"
WIKI_ZHANGBICHEN = "https://zh.wikipedia.org/wiki/%E5%BC%A0%E7%A2%A7%E6%99%A8"
WIKI_MAOBUYI = "https://zh.wikipedia.org/wiki/%E6%AF%9B%E4%B8%8D%E6%98%93"
WIKI_HUXIA = "https://zh.wikipedia.org/wiki/%E8%83%A1%E5%A4%8F"
WIKI_YUKEWEI = "https://zh.wikipedia.org/wiki/%E9%83%81%E5%8F%AF%E5%94%AF"
WIKI_JUJINGYI = "https://zh.wikipedia.org/wiki/%E9%9E%A0%E5%A9%A7%E7%A6%95"


def e(
    year,
    release_date,
    precision,
    title,
    artist,
    category,
    score,
    tier,
    confidence,
    evidence_basis,
    source_type,
    source_title,
    source_url,
    source_note,
    selection_reason,
):
    return {
        "year": year,
        "release_date": release_date,
        "release_precision": precision,
        "title": title,
        "artist": artist,
        "category": category,
        "popularity_score": score,
        "popularity_tier": tier,
        "confidence": confidence,
        "evidence_basis": evidence_basis,
        "selection_reason": selection_reason,
        "sources": [
            {
                "type": source_type,
                "title": source_title,
                "url": source_url,
                "note": source_note,
            }
        ],
    }


def ne_song(song_id):
    return f"https://music.163.com/#/song?id={song_id}"


SONGS = [
    e(2008, "2008-07-29", "day", "诛仙·情醉", "董贞", "xianxia_china_style", 4, "circle_hit", "high", "EP release date containing the song", "encyclopedia", "董贞 - 维基百科", WIKI_DONGZHEN, "2008-07-29 EP 《蜕变》 track list includes 诛仙·情醉.", "早期仙侠中国风代表作，古风圈辨识度高。"),
    e(2008, "2008-10-15", "day", "兰亭序", "周杰伦", "mainstream_china_style", 5, "mainstream_hit", "high", "album/platform release date", "music_platform_api", "NetEase Cloud Music search result", ne_song(185701), "Observed 周杰伦/兰亭序 in album 魔杰座: 2008-10-15 China date.", "主流中国风大热歌曲，古典意象强，优先级高。"),
    e(2008, "2008-10-18", "day", "醉赤壁", "林俊杰", "mainstream_china_style_game", 5, "mainstream_hit", "medium", "album release date", "encyclopedia", "JJ陆 - 维基百科", "https://zh.wikipedia.org/wiki/JJ%E9%99%B8", "Album 《JJ陆》 was released in 2008 and includes 醉赤壁.", "三国题材网游歌，传播度高。"),
    e(2008, "2008-10-20", "day", "画心", "张靓颖", "film_china_style", 5, "mainstream_hit", "high", "music-platform single publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(327089), "Observed 张靓颖/画心 single publishTime: 2008-10-20 China date.", "《画皮》主题歌，2008 年古典影视情歌中最火的一档。"),
    e(2008, "2008-04-29", "day", "少年中国", "李宇春", "mainstream_china_style", 4, "mainstream_hit", "medium", "album/single release year", "encyclopedia", "少年中国 - 维基百科", "https://zh.wikipedia.org/wiki/%E5%B0%91%E5%B9%B4%E4%B8%AD%E5%9B%BD", "Article identifies the Li Yuchun song and 2008 release context.", "非严格古风，但国风符号明显且当年传播度高。"),
    e(2008, "2008-12-31", "year", "天下", "张杰", "wuxia_china_style", 4, "mainstream_hit", "medium", "release year", "music_platform_page", "NetEase Cloud Music song page", ne_song(191232), "Platform pages and public listings place 张杰/天下 in 2008; exact day should be rechecked.", "武侠意象强，2008 前后流行度高。"),
    e(2008, "2008-12-31", "year", "倾尽天下", "河图", "gufeng", 5, "circle_classic", "low", "widely cited release year", "encyclopedia", "河图 - 维基百科", WIKI_HETU, "Representative work; exact first-publish date is unstable across public pages.", "古风圈标志性作品，虽然首发日期需复核，但热度足以保留。"),
    e(2008, "2008-07-29", "day", "绿蔷薇", "董贞", "xianxia_china_style", 2, "early_catalog", "medium", "EP release date containing the song", "encyclopedia", "董贞 - 维基百科", WIKI_DONGZHEN, "2008-07-29 EP 《蜕变》 track list includes 绿蔷薇.", "用于补足早期年份；同 EP 来源稳定，但热度弱于头部曲。"),

    e(2009, "2009-08-27", "day", "相思引", "董贞", "xianxia_china_style", 4, "circle_hit", "high", "album release date containing the song", "encyclopedia", "董贞 - 维基百科", WIKI_DONGZHEN, "2009-08-27 album 《返璞归贞》 track list includes 相思引.", "董贞早期代表作。"),
    e(2009, "2009-08-27", "day", "金缕衣", "董贞", "xianxia_china_style", 4, "circle_hit", "high", "album release date containing the song", "encyclopedia", "董贞 - 维基百科", WIKI_DONGZHEN, "2009-08-27 album 《返璞归贞》 track list includes 金缕衣.", "董贞早期代表作。"),
    e(2009, "2009-08-27", "day", "雕花笼", "董贞", "xianxia_china_style", 4, "circle_hit", "high", "album release date containing the song", "encyclopedia", "董贞 - 维基百科", WIKI_DONGZHEN, "2009-08-27 album 《返璞归贞》 track list includes 雕花笼.", "仙侠中国风圈层传播度较高。"),
    e(2009, "2009-08-27", "day", "回到起点", "董贞", "xianxia_china_style", 4, "circle_hit", "high", "album release date containing the song", "encyclopedia", "董贞 - 维基百科", WIKI_DONGZHEN, "2009-08-27 album 《返璞归贞》 track list includes 回到起点.", "仙剑同人/游戏音乐听众中知名。"),
    e(2009, "2009-08-27", "day", "逍遥游", "董贞", "xianxia_china_style", 3, "circle_hit", "high", "album release date containing the song", "encyclopedia", "董贞 - 维基百科", WIKI_DONGZHEN, "2009-08-27 album 《返璞归贞》 track list includes 逍遥游.", "仙侠中国风曲目，早期圈层代表。"),
    e(2009, "2009-01-10", "day", "庐州月", "许嵩", "mainstream_china_style", 5, "mainstream_hit", "medium", "album release date containing the song", "music_platform_page", "NetEase Cloud Music song page", ne_song(167850), "Public platform pages place 庐州月 in album 《自定义》, 2009.", "主流中国风热门作品，优先级高。"),
    e(2009, "2009-12-28", "day", "凤凰劫", "河图", "gufeng", 4, "circle_classic", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(101145), "Observed 河图/凤凰劫 in album 河图精选: 2009-12-28 China date.", "河图早期古风代表作。"),
    e(2009, "2009-12-28", "day", "寒衣调", "河图", "gufeng", 4, "circle_classic", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(101138), "Observed 河图/寒衣调 in album 河图精选: 2009-12-28 China date.", "早期古风圈常见代表曲。"),

    e(2010, "2010-09-30", "day", "风起天阑", "河图", "gufeng", 5, "circle_classic", "high", "album release month plus platform date", "encyclopedia", "河图 - 维基百科", WIKI_HETU, "Album 《风起天阑》 listed as 2010-10; platform date observed as 2010-09-30.", "河图最重要代表作之一。"),
    e(2010, "2010-09-30", "day", "第三十八年夏至", "河图", "gufeng", 5, "circle_classic", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(101126), "Observed album publishTime for 第三十八年夏至: 2010-09-30 China date.", "河图代表作，古风圈知名度高。"),
    e(2010, "2010-09-30", "day", "白衣", "河图", "gufeng", 4, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(101118), "Observed 河图/白衣 in album 风起天阑: 2010-09-30 China date.", "《风起天阑》专辑中传播度较高曲目。"),
    e(2010, "2010-09-30", "day", "伶仃谣", "河图", "gufeng", 3, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(101120), "Observed 河图/伶仃谣 in album 风起天阑: 2010-09-30 China date.", "《风起天阑》专辑古风曲目。"),
    e(2010, "2010-04-11", "day", "半城烟沙", "许嵩", "mainstream_china_style_game", 5, "mainstream_hit", "high", "single release date", "encyclopedia", "半城烟沙 - 维基百科", "https://zh.wikipedia.org/wiki/%E5%8D%8A%E5%9F%8E%E7%83%9F%E6%B2%99", "Article lists release date 2010-04-11 and game theme context.", "主流中国风/游戏歌大热。"),
    e(2010, "2010-05-18", "day", "烟花易冷", "周杰伦", "mainstream_china_style", 5, "mainstream_hit", "high", "album release date containing the song", "encyclopedia", "跨时代 - 维基百科", "https://zh.wikipedia.org/wiki/%E8%B7%A8%E6%99%82%E4%BB%A3", "Album 《跨时代》 released 2010-05-18; includes 烟花易冷.", "主流中国风高热度歌曲。"),
    e(2010, "2010-08-19", "day", "花神泪", "HITA", "gufeng", 4, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(239543), "Observed HITA/花神泪 in album 百变: 2010-08-19 China date.", "HITA 早期古风代表曲。"),
    e(2010, "2010-12-31", "year", "清明上河图", "李玉刚", "mainstream_china_style", 4, "mainstream_hit", "low", "release year from public listings", "music_platform_page", "NetEase Cloud Music search page", "https://music.163.com/#/search/m/?s=%E6%B8%85%E6%98%8E%E4%B8%8A%E6%B2%B3%E5%9B%BE%20%E6%9D%8E%E7%8E%89%E5%88%9A&type=1", "Exact original single date needs manual recheck; later remixes dominate platform search.", "知名中国风作品，热度高但首发日期证据弱。"),

    e(2011, "2011-09-01", "day", "琴师", "音频怪物", "gufeng", 5, "circle_classic", "high", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(184467), "Observed 音频怪物/琴师 in album 老妖的奇异之旅: 2011-09-01 China date.", "古风圈经典曲，优先级高。"),
    e(2011, "2011-07-17", "day", "天命风流", "绯村柯北", "gufeng", 4, "circle_hit", "medium", "music-platform single publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(492151100), "Observed 绯村柯北/天命风流 single publishTime: 2011-07-17 China date.", "古风圈常见代表曲。"),
    e(2011, "2011-09-23", "day", "兰若词", "刘亦菲", "xianxia_china_style", 4, "mainstream_adjacent", "medium", "music-platform single publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(255739), "Observed 刘亦菲/兰若词 single publishTime: 2011-09-23 China date.", "游戏/仙侠题材中国风曲目。"),
    e(2011, "2011-05-15", "day", "唱给你的歌", "河图", "gufeng_artist_representative", 4, "circle_hit", "medium", "album release month plus platform date", "encyclopedia", "河图 - 维基百科", WIKI_HETU, "Album 《唱给你的歌》 listed as 2011-05; platform date observed as 2011-05-15.", "河图代表作。"),
    e(2011, "2011-05-15", "day", "如花", "河图", "gufeng", 4, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(101079), "Observed 河图/如花 in album 唱给你的歌: 2011-05-15 China date.", "河图代表作。"),
    e(2011, "2011-05-15", "day", "老酒街", "河图", "gufeng_artist_representative", 3, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(101093), "Observed 河图/老酒街 in album 唱给你的歌: 2011-05-15 China date.", "河图圈层代表曲。"),
    e(2011, "2011-11-01", "day", "醉梦仙霖", "董贞", "xianxia_china_style", 4, "circle_hit", "high", "album release date containing the song", "encyclopedia", "董贞 - 维基百科", WIKI_DONGZHEN, "2011-11-01 album 《九音贞经》 track list includes 醉梦仙霖.", "仙侠中国风代表曲。"),
    e(2011, "2011-04-01", "day", "千百度", "许嵩", "mainstream_china_style", 4, "mainstream_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(167732), "Observed 许嵩/千百度 in album 苏格拉没有底: 2011-04-01 China date.", "主流中国风高传播作品。"),

    e(2012, "2012-12-15", "day", "上邪", "小曲儿", "gufeng", 5, "circle_classic", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28188382), "Observed 小曲儿/上邪 in album 曲倾天下: 2012-12-15 China date.", "古风圈高知名度曲目。"),
    e(2012, "2012-12-15", "day", "谓我", "小曲儿", "gufeng", 4, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28188386), "Observed 小曲儿/谓我 in album 曲倾天下: 2012-12-15 China date.", "《曲倾天下》代表曲之一。"),
    e(2012, "2012-12-15", "day", "双抛桥", "小曲儿 / 晃儿", "gufeng", 4, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28188387), "Observed 双抛桥 in album 曲倾天下: 2012-12-15 China date.", "古风圈对唱代表曲。"),
    e(2012, "2012-12-15", "day", "对黄昏", "小曲儿", "gufeng", 3, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28188384), "Observed 小曲儿/对黄昏 in album 曲倾天下: 2012-12-15 China date.", "小曲儿专辑曲目，用于补齐早期代表池。"),
    e(2012, "2012-12-15", "day", "燕都旧事", "小曲儿", "gufeng", 3, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28188381), "Observed 小曲儿/燕都旧事 in album 曲倾天下: 2012-12-15 China date.", "小曲儿专辑曲目，用于补齐早期代表池。"),
    e(2012, "2012-12-15", "day", "剑心(藏剑)", "小曲儿", "gufeng_game", 3, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28188380), "Observed 小曲儿/剑心 in album 曲倾天下: 2012-12-15 China date.", "剑三题材古风圈曲目。"),
    e(2012, "2012-05-20", "day", "烟影如画", "只有影子 / 重小烟", "gufeng", 4, "circle_hit", "medium", "music-platform single publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(29089306), "Observed 烟影如画 single publishTime: 2012-05-20 China date.", "古风圈传播度较高。"),
    e(2012, "2012-08-10", "day", "商女恨", "银临", "gufeng", 3, "circle_hit", "medium", "artist discography single date", "encyclopedia", "银临 - 维基百科", WIKI_YINLIN, "Single list includes 商女恨 on 2012-08-10.", "银临早期古风单曲。"),

    e(2013, "2013-04-09", "day", "锦鲤抄", "银临 / 云の泣", "gufeng", 5, "circle_classic", "high", "single release date", "encyclopedia", "锦鲤抄 - 维基百科", "https://zh.wikipedia.org/wiki/%E9%94%A6%E9%B2%A4%E6%8A%84", "Article lists release date 2013-04-09 and genre gufeng.", "年度级原创古风代表作。"),
    e(2013, "2013-08-23", "day", "棠梨煎雪", "银临", "gufeng", 5, "circle_classic", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28188427), "Observed 银临/棠梨煎雪 in album 腐草为萤: 2013-08-23 China date.", "银临代表作，古风圈知名度高。"),
    e(2013, "2013-08-23", "day", "腐草为萤", "银临", "gufeng", 4, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28188426), "Observed 银临/腐草为萤 in album 腐草为萤: 2013-08-23 China date.", "银临专辑同名曲。"),
    e(2013, "2013-08-23", "day", "浮生辞", "银临", "gufeng", 3, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28188428), "Observed 银临/浮生辞 in album 腐草为萤: 2013-08-23 China date.", "银临早期专辑曲目。"),
    e(2013, "2013-11-05", "day", "非鱼", "五色石南叶 / 慕寒", "gufeng_game", 4, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(27928580), "Observed 非鱼 in album 文武双全: 2013-11-05 China date.", "剑三题材古风圈热门曲。"),
    e(2013, "2013-05-25", "day", "剑起苍澜", "董真", "xianxia_china_style", 4, "circle_hit", "medium", "music-platform single publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(27867311), "Public platform result places 董真/剑起苍澜 in 2013; exact ID may need manual recheck if reused.", "仙剑同人/仙侠题材高知名度曲。"),
    e(2013, "2013-04-02", "day", "陌上花早", "河图", "gufeng", 3, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(27571866), "Observed 河图/陌上花早 in album 倾尽天下: 2013-04-02 China date.", "河图《倾尽天下》专辑曲目。"),
    e(2013, "2013-04-02", "day", "海棠酒满", "河图", "gufeng", 3, "circle_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(27571865), "Observed 河图/海棠酒满 in album 倾尽天下: 2013-04-02 China date.", "河图《倾尽天下》专辑曲目。"),

    e(2014, "2014-01-31", "month", "卷珠帘", "霍尊", "mainstream_guofeng", 5, "mainstream_hit", "high", "television performance/release year", "encyclopedia", "卷珠帘 - 维基百科", "https://zh.wikipedia.org/wiki/%E5%8D%B7%E7%8F%A0%E5%B8%98_(%E6%AD%8C%E6%9B%B2)", "Article describes the song and its 2014 China Song airing context.", "2014 最具传播度国风歌曲之一。"),
    e(2014, "2014-08-26", "day", "山水之间", "许嵩", "mainstream_china_style", 5, "mainstream_hit", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(28802028), "Observed 许嵩/山水之间 in album 不如吃茶去: 2014-08-26 China date.", "主流中国风热门作品。"),
    e(2014, "2014-08-26", "day", "惊鸿一面", "许嵩 / 黄龄", "mainstream_china_style", 5, "mainstream_hit", "medium", "album release date containing the song", "music_platform_page", "NetEase Cloud Music song page", ne_song(28802026), "Public platform pages place 惊鸿一面 in album 不如吃茶去, 2014.", "许嵩中国风代表曲之一，传播度高。"),
    e(2014, "2014-08-26", "day", "弹指一挥间", "许嵩", "mainstream_china_style", 3, "mainstream_adjacent", "medium", "album release date containing the song", "music_platform_page", "NetEase Cloud Music song page", ne_song(28802031), "Public platform pages place 弹指一挥间 in album 不如吃茶去, 2014.", "同专辑中国风/古典意象曲目。"),
    e(2014, "2014-12-09", "day", "十世镜", "银临", "gufeng_game", 4, "circle_hit", "medium", "artist discography single date", "encyclopedia", "银临 - 维基百科", WIKI_YINLIN, "Single list includes 十世镜 on 2014-12-09.", "倩女幽魂主题曲，古风圈传播度较高。"),
    e(2014, "2014-01-01", "day", "眉间雪", "晴愔", "gufeng_game", 5, "circle_classic", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(29572090), "Observed 晴愔/眉间雪 in album 热门华语244: 2014-01-01 China date.", "剑三同人古风圈经典。"),
    e(2014, "2014-12-31", "year", "泸沽寻梦", "银临", "gufeng", 3, "circle_hit", "medium", "artist discography year", "encyclopedia", "银临 - 维基百科", WIKI_YINLIN, "Artist discography records mid-2010s gufeng singles; exact date should be rechecked.", "银临古风曲目，用于扩展 2014 年代表池。"),
    e(2014, "2014-12-31", "year", "不朽", "音频怪物", "gufeng_fandom", 4, "circle_hit", "low", "widely cited release year", "music_platform_page", "NetEase Cloud Music search page", "https://music.163.com/#/search/m/?s=%E4%B8%8D%E6%9C%BD%20%E9%9F%B3%E9%A2%91%E6%80%AA%E7%89%A9&type=1", "Exact first-release date needs manual recheck.", "盗墓笔记同人圈传播度高。"),

    e(2015, "2015-01-27", "day", "牵丝戏", "银临 / Aki阿杰", "china_style_gufeng_adjacent", 5, "circle_classic", "high", "single release date", "encyclopedia", "牵丝戏 - 维基百科", "https://zh.wikipedia.org/wiki/%E7%89%B5%E4%B8%9D%E6%88%8F", "Article lists release date 2015-01-27.", "戏腔中国风/古风代表作。"),
    e(2015, "2015-03-05", "day", "权御天下", "乌龟Sui / 洛天依", "vocaloid_gufeng_representative", 5, "circle_classic", "high", "single/video release date", "encyclopedia", "权御天下 - 维基百科", "https://zh.wikipedia.org/wiki/%E6%9D%83%E5%BE%A1%E5%A4%A9%E4%B8%8B", "Article lists release date 2015-03-05 and representative gufeng status.", "VOCALOID 古风代表作。"),
    e(2015, "2015-07-14", "day", "千古", "阿兰 / 许嵩", "china_style_xianxia", 5, "mainstream_hit", "high", "single release date", "encyclopedia", "千古 - 维基百科", "https://zh.wikipedia.org/wiki/%E5%8D%83%E5%8F%A4", "Article lists Alan version released 2015-07-14.", "《花千骨》相关高热度中国风歌曲。"),
    e(2015, "2015-06-15", "day", "年轮", "张碧晨", "xianxia_ost", 5, "mainstream_hit", "high", "artist discography OST date", "encyclopedia", "张碧晨 - 维基百科", WIKI_ZHANGBICHEN, "OST list includes 年轮 on 2015-06-15.", "《花千骨》插曲，高传播度。"),
    e(2015, "2015-07-15", "day", "不可说", "霍建华 / 赵丽颖", "xianxia_ost", 5, "mainstream_hit", "medium", "OST album release date", "music_platform_page", "NetEase Cloud Music search page", "https://music.163.com/#/search/m/?s=%E4%B8%8D%E5%8F%AF%E8%AF%B4%20%E8%8A%B1%E5%8D%83%E9%AA%A8&type=1", "Public platform listings place it in 花千骨 OST, 2015.", "《花千骨》现象级 OST。"),
    e(2015, "2015-09-18", "day", "红颜旧", "刘涛", "costume_drama_ost", 4, "mainstream_hit", "medium", "TV drama airing/release year", "encyclopedia", "琅琊榜 - 维基百科", "https://zh.wikipedia.org/wiki/%E7%91%AF%E7%90%8A%E6%A6%9C_%28%E9%9B%BB%E8%A6%96%E5%8A%87%29", "Drama aired in 2015 and article lists TV songs; exact single release needs recheck.", "《琅琊榜》插曲，古装剧受众中传播度高。"),
    e(2015, "2015-12-31", "year", "悟空", "戴荃", "mainstream_guofeng", 4, "mainstream_hit", "medium", "television performance/release year", "encyclopedia", "中国好歌曲 - 维基百科", "https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%A5%BD%E6%AD%8C%E6%9B%B2", "Song became known through 中国好歌曲; exact single issue date differs by platform.", "国风/戏曲化表达，传播度高。"),
    e(2015, "2015-12-31", "year", "典狱司", "音频怪物", "gufeng", 4, "circle_hit", "low", "widely cited release year", "music_platform_page", "NetEase Cloud Music search page", "https://music.163.com/#/search/m/?s=%E5%85%B8%E7%8B%B1%E5%8F%B8%20%E9%9F%B3%E9%A2%91%E6%80%AA%E7%89%A9&type=1", "Original issue date is hard to verify; later covers have clearer platform dates.", "古风圈高知名度作品，保留但需复核原始发布时间。"),

    e(2016, "2016-05-20", "day", "大鱼", "周深", "china_style_film_song", 5, "mainstream_hit", "high", "single release date", "encyclopedia", "大鱼 (歌曲) - 维基百科", "https://zh.wikipedia.org/wiki/%E5%A4%A7%E9%B1%BC_%28%E6%AD%8C%E6%9B%B2%29", "Article lists release date 2016-05-20.", "国风/奇幻审美强，出圈度极高。"),
    e(2016, "2016-07-17", "day", "不老梦", "银临", "gufeng", 5, "circle_classic", "high", "artist discography single date", "encyclopedia", "银临 - 维基百科", WIKI_YINLIN, "Single list includes 不老梦 on 2016-07-17.", "银临获奖/代表作。"),
    e(2016, "2016-10-15", "day", "东风志", "银临 / 慕寒", "gufeng", 4, "circle_hit", "high", "artist discography single date", "encyclopedia", "银临 - 维基百科", WIKI_YINLIN, "Single list includes 东风志 ft. 慕寒 on 2016-10-15.", "古风圈常见热门合唱。"),
    e(2016, "2016-04-16", "day", "霜雪千年", "双笙 / 封茗囧菌", "vocaloid_gufeng_cover", 4, "circle_hit", "medium", "music-platform cover publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(409650851), "Observed 双笙/封茗囧菌 cover publishTime: 2016-04-16 China date.", "翻唱版传播度高。"),
    e(2016, "2016-03-04", "day", "山外小楼夜听雨", "任然", "gufeng_adjacent_pop", 4, "mainstream_adjacent", "medium", "music-platform album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(405597568), "Observed 任然/山外小楼夜听雨 in album 从小到大: 2016-03-04 China date.", "国风意象流行歌，传播度较高。"),
    e(2016, "2016-09-15", "day", "典狱司", "张承煜（小魂）cover", "gufeng_cover", 4, "circle_hit", "medium", "music-platform cover publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(430787411), "Observed 小魂 cover publishTime: 2016-09-15 China date.", "热门翻唱版本使作品继续传播。"),
    e(2016, "2016-12-31", "day", "九九八十一", "ilem / 乐正绫", "vocaloid_gufeng_adjacent", 5, "circle_classic", "low", "Bilibili New Year Gala/public performance year", "encyclopedia", "洛天依 - 维基百科", "https://zh.wikipedia.org/wiki/%E6%B4%9B%E5%A4%A9%E4%BE%9D", "Page notes 2016-12-31 performance of 九九八十一 with 乐正绫; original投稿需复核。", "VOCALOID 圈层超高热度。"),
    e(2016, "2016-12-31", "year", "故城", "银临", "gufeng", 3, "circle_hit", "medium", "artist discography year", "encyclopedia", "银临 - 维基百科", WIKI_YINLIN, "Artist discography covers 2016 gufeng singles; exact day should be rechecked.", "银临古风作品，用于补足年度候选池。"),

    e(2017, "2017-01-11", "day", "红昭愿", "音阙诗听", "gufeng_guofeng", 5, "mainstream_hit", "high", "music-platform single publish date plus group page", "encyclopedia", "音阙诗听 - 维基百科", "https://zh.wikipedia.org/wiki/%E9%9F%B3%E9%98%99%E8%AF%97%E5%90%AC", "Group page lists representative works and awards; platform date observed as 2017-01-11.", "2017 国风出圈代表作。"),
    e(2017, "2017-01-09", "day", "凉凉", "杨宗纬 / 张碧晨", "xianxia_ost", 5, "mainstream_hit", "high", "artist discography OST date", "encyclopedia", "张碧晨 - 维基百科", WIKI_ZHANGBICHEN, "OST list includes 凉凉 on 2017-01-09.", "《三生三世十里桃花》现象级 OST。"),
    e(2017, "2017-07-04", "day", "九张机", "叶炫清", "costume_drama_ost", 5, "mainstream_hit", "medium", "music-platform single publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(488256319), "Observed 叶炫清/九张机 single publishTime: 2017-07-04 China date.", "古装网剧 OST，高传播度。"),
    e(2017, "2017-08-03", "day", "醉里红尘", "刘惜君", "costume_drama_ost", 4, "mainstream_adjacent", "medium", "music-platform OST album publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(491695403), "Observed 刘惜君/醉里红尘 in 醉玲珑 OST: 2017-08-03 China date.", "古装剧 OST，受众面较广。"),
    e(2017, "2017-06-25", "day", "我的一个道姑朋友", "萧忆情Alex cover / LON", "gufeng_cover", 5, "circle_classic", "low", "music-platform cover publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(486707381), "Observed 萧忆情Alex cover publishTime: 2017-06-25 China date; source-chain is complex.", "古风圈流传度高，但版本/版权链条复杂。"),
    e(2017, "2017-06-12", "day", "桃花诺", "邓紫棋", "costume_drama_ost", 5, "mainstream_hit", "medium", "drama first-air date and ending-theme listing", "encyclopedia", "上古情歌 - 维基百科", "https://zh.wikipedia.org/wiki/%E4%B8%8A%E5%8F%A4%E6%83%85%E6%AD%8C", "Article lists 桃花诺 as the ending theme and the drama first aired on 2017-06-12.", "古装剧片尾曲，邓紫棋演唱，传播度高。"),
    e(2017, "2017-05-25", "day", "望", "张碧晨 / 赵丽颖", "costume_drama_ost", 4, "mainstream_adjacent", "high", "artist discography OST date", "encyclopedia", "张碧晨 - 维基百科", WIKI_ZHANGBICHEN, "OST list includes 望 on 2017-05-25.", "《楚乔传》片头曲，古装剧传播面广。"),
    e(2017, "2017-12-31", "year", "繁花", "董真", "xianxia_ost", 4, "mainstream_adjacent", "medium", "release year / OST context", "encyclopedia", "董贞 - 维基百科", WIKI_DONGZHEN, "董真/董贞 page records xianxia China-style works; exact day should be rechecked.", "《三生三世十里桃花》相关歌曲，受众面广。"),

    e(2018, "2018-09-27", "day", "赤伶", "HITA", "gufeng", 5, "circle_classic", "high", "single release date", "encyclopedia", "赤伶 - 维基百科", "https://zh.wikipedia.org/wiki/%E8%B5%A4%E4%BC%B6", "Article lists release date 2018-09-27 and genre gufeng.", "原创古风戏腔代表作。"),
    e(2018, "2018-12-08", "day", "爱殇", "小时姑娘", "costume_drama_ost", 5, "mainstream_adjacent", "medium", "music-platform single publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(1332153723), "Observed 小时姑娘/爱殇 single publishTime: 2018-12-08 China date.", "《东宫》插曲，后续传播度高。"),
    e(2018, "2018-02-10", "day", "不染", "毛不易", "xianxia_ost", 5, "mainstream_hit", "high", "artist discography single date", "encyclopedia", "毛不易 - 维基百科", WIKI_MAOBUYI, "Single list includes 不染 on 2018-02-10.", "《香蜜沉沉烬如霜》主题曲，热度高。"),
    e(2018, "2018-03-19", "day", "左手指月", "萨顶顶", "xianxia_ost", 5, "mainstream_hit", "high", "OST release/promo date", "encyclopedia", "香蜜沉沉烬如霜 - 维基百科", "https://zh.wikipedia.org/wiki/%E9%A6%99%E8%9C%9C%E6%B2%89%E6%B2%89%E7%87%BC%E5%A6%82%E9%9C%9C", "Article notes the second theme song 左手指月上线 on 2018-03-19.", "《香蜜沉沉烬如霜》片尾曲，仙侠 OST 高热度代表。"),
    e(2018, "2018-06-08", "day", "落花成泥", "鞠婧祎", "costume_drama_ost", 5, "mainstream_hit", "high", "artist discography OST date", "encyclopedia", "鞠婧祎 - 维基百科", WIKI_JUJINGYI, "OST list includes 落花成泥 on 2018-06-08 for 芸汐传.", "《芸汐传》宣传曲与片头曲，轻古风传播度高。"),
    e(2018, "2018-07-01", "day", "叹云兮", "鞠婧祎", "costume_drama_ost", 5, "mainstream_hit", "high", "artist discography OST date", "encyclopedia", "鞠婧祎 - 维基百科", WIKI_JUJINGYI, "OST list includes 叹云兮 on 2018-07-01 for 芸汐传.", "《芸汐传》片尾曲，国风新锐奖相关传播。"),
    e(2018, "2018-12-22", "day", "知否知否", "胡夏 / 郁可唯", "costume_drama_ost", 5, "mainstream_hit", "high", "artist discography single date", "encyclopedia", "胡夏 - 维基百科", WIKI_HUXIA, "Single list includes 知否知否 on 2018-12-22.", "古装剧主题曲，后续多次登榜。"),
    e(2018, "2018-05-31", "day", "一拜天地", "萧忆情Alex cover", "gufeng_cover", 4, "circle_hit", "medium", "music-platform cover publish date", "music_platform_api", "NetEase Cloud Music search result", ne_song(570176754), "Observed 萧忆情Alex cover publishTime: 2018-05-31 China date.", "古风圈高传播填词/翻唱作品。"),
]


metadata = {
    "title": "Famous gufeng / guofeng songs released from 2008 to 2018",
    "created_at": "2026-06-29",
    "updated_at": "2026-06-29",
    "scope": "Representative well-known Chinese gufeng, guofeng, xianxia, wuxia, ancient-costume OST, VOCALOID, and adjacent China-style songs with release years between 2008 and 2018.",
    "selection_policy": "Each year has at least 8 songs. When candidates were abundant, songs with stronger mainstream virality, circle-classic status, awards, OST exposure, or platform recurrence were prioritized.",
    "date_policy": "release_date is exact when release_precision is day. For month/year precision rows, the date is a sorting placeholder and should not be treated as an exact first-release date.",
    "popularity_score": {
        "5": "Very hot: mainstream hit, circle classic, or viral platform song.",
        "4": "Hot within gufeng/guofeng/costume-drama audiences.",
        "3": "Recognizable representative track, useful for yearly coverage.",
        "2": "Early catalog/deep-cut retained to satisfy sparse early-year coverage.",
        "1": "Weak candidate; none currently selected."
    },
    "confidence_scale": {
        "high": "Dedicated encyclopedia, artist discography, or stable release page supports the date/classification.",
        "medium": "Music-platform date, album date, or adjacent source supports the year; exact first-release or strict classification may need review.",
        "low": "Retained because it is hot or useful for coverage, but the release date/source chain needs manual follow-up."
    },
}


def validate():
    by_year = {}
    keys = set()
    for song in SONGS:
        by_year[song["year"]] = by_year.get(song["year"], 0) + 1
        key = (song["year"], song["title"], song["artist"])
        if key in keys:
            raise ValueError(f"Duplicate row: {key}")
        keys.add(key)
        if not 2008 <= song["year"] <= 2018:
            raise ValueError(f"Year out of range: {song}")
        if song["popularity_score"] < 1 or song["popularity_score"] > 5:
            raise ValueError(f"Bad popularity_score: {song}")
    missing = {year: by_year.get(year, 0) for year in range(2008, 2019) if by_year.get(year, 0) < 8}
    if missing:
        raise ValueError(f"Years below 8 rows: {missing}")


def write_outputs():
    validate()
    songs = sorted(SONGS, key=lambda row: (row["year"], -row["popularity_score"], row["release_date"], row["title"]))
    OUT_JSON.write_text(
        json.dumps({"metadata": metadata, "songs": songs}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    fields = [
        "year",
        "release_date",
        "release_precision",
        "title",
        "artist",
        "category",
        "popularity_score",
        "popularity_tier",
        "confidence",
        "evidence_basis",
        "source_type",
        "source_url",
        "selection_reason",
    ]
    with OUT_CSV.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=fields)
        writer.writeheader()
        for song in songs:
            row = {field: song.get(field, "") for field in fields}
            row["source_type"] = song["sources"][0]["type"]
            row["source_url"] = song["sources"][0]["url"]
            writer.writerow(row)


if __name__ == "__main__":
    write_outputs()
    print(f"Wrote {len(SONGS)} songs to {OUT_JSON.name} and {OUT_CSV.name}")
