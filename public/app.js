let THREE = window.THREE || null;

const $ = (id) => document.getElementById(id);
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAX_BLESSING_LENGTH = 40;

const simplifiedToTraditionalMap = {
    '万': '萬', '与': '與', '业': '業', '东': '東', '丝': '絲', '严': '嚴', '丧': '喪', '个': '個', '丰': '豐', '临': '臨',
    '为': '為', '丽': '麗', '举': '舉', '义': '義', '乌': '烏', '乐': '樂', '乔': '喬', '习': '習', '乡': '鄉', '书': '書',
    '买': '買', '乱': '亂', '争': '爭', '于': '於', '亏': '虧', '云': '雲', '亚': '亞', '产': '產', '亲': '親', '亿': '億',
    '仅': '僅', '从': '從', '仑': '侖', '仓': '倉', '仪': '儀', '们': '們', '价': '價', '众': '眾', '优': '優', '会': '會',
    '伞': '傘', '传': '傳', '伤': '傷', '伦': '倫', '伟': '偉', '侧': '側', '侥': '僥', '侠': '俠', '侣': '侶', '侦': '偵',
    '侨': '僑', '侩': '儈', '俭': '儉', '债': '債', '倾': '傾', '偻': '僂', '偿': '償', '儿': '兒', '兑': '兌', '党': '黨',
    '兰': '蘭', '关': '關', '兴': '興', '养': '養', '兽': '獸', '内': '內', '冈': '岡', '册': '冊', '写': '寫', '军': '軍',
    '农': '農', '决': '決', '况': '況', '冻': '凍', '净': '淨', '凉': '涼', '减': '減', '凑': '湊', '凤': '鳳', '凯': '凱',
    '击': '擊', '凿': '鑿', '划': '劃', '刘': '劉', '则': '則', '刚': '剛', '创': '創', '删': '刪', '别': '別', '剂': '劑',
    '剑': '劍', '剧': '劇', '劝': '勸', '办': '辦', '务': '務', '动': '動', '励': '勵', '劲': '勁', '劳': '勞', '势': '勢',
    '勋': '勳', '华': '華', '协': '協', '单': '單', '卖': '賣', '卢': '盧', '卫': '衛', '却': '卻', '历': '歷', '厉': '厲',
    '压': '壓', '厌': '厭', '县': '縣', '参': '參', '双': '雙', '发': '發', '变': '變', '叠': '疊', '叶': '葉', '号': '號',
    '叹': '嘆', '听': '聽', '启': '啟', '吴': '吳', '呐': '吶', '员': '員', '呗': '唄', '呙': '咼', '呜': '嗚', '咏': '詠',
    '咙': '嚨', '咛': '嚀', '咸': '鹹', '响': '響', '哑': '啞', '哗': '嘩', '哟': '喲', '唤': '喚', '唧': '嘰', '啸': '嘯',
    '喷': '噴', '嘱': '囑', '噜': '嚕', '团': '團', '园': '園', '围': '圍', '国': '國', '图': '圖', '圆': '圓', '圣': '聖',
    '场': '場', '坏': '壞', '块': '塊', '坚': '堅', '坛': '壇', '坝': '壩', '坟': '墳', '垄': '壟', '垒': '壘', '垦': '墾',
    '垫': '墊', '垭': '埡', '尘': '塵', '堑': '塹', '墙': '牆', '壮': '壯', '声': '聲', '壳': '殼', '处': '處', '备': '備',
    '复': '復', '够': '夠', '头': '頭', '夹': '夾', '夺': '奪', '奋': '奮', '奖': '獎', '奥': '奧', '妆': '妝', '妇': '婦',
    '妈': '媽', '娇': '嬌', '娄': '婁', '娱': '娛', '婴': '嬰', '孙': '孫', '学': '學', '宁': '寧', '宝': '寶', '实': '實',
    '宠': '寵', '审': '審', '宪': '憲', '宫': '宮', '宽': '寬', '宾': '賓', '寿': '壽', '将': '將', '尔': '爾', '尧': '堯',
    '尴': '尷', '尽': '盡', '层': '層', '屉': '屜', '届': '屆', '属': '屬', '岁': '歲', '岂': '豈', '岗': '崗', '岛': '島',
    '岭': '嶺', '岳': '嶽', '峡': '峽', '峦': '巒', '巅': '巔', '币': '幣', '帅': '帥', '师': '師', '帐': '帳', '带': '帶',
    '帧': '幀', '帮': '幫', '干': '乾', '并': '並', '广': '廣', '庄': '莊', '庆': '慶', '庐': '廬', '库': '庫', '应': '應',
    '庙': '廟', '废': '廢', '开': '開', '异': '異', '弃': '棄', '张': '張', '弥': '彌', '弯': '彎', '弹': '彈', '强': '強',
    '归': '歸', '当': '當', '录': '錄', '彦': '彥', '彻': '徹', '径': '徑', '忆': '憶', '忧': '憂', '怀': '懷', '态': '態',
    '怂': '慫', '总': '總', '恋': '戀', '恒': '恆', '恳': '懇', '恶': '惡', '恼': '惱', '悦': '悅', '悬': '懸', '悭': '慳',
    '惊': '驚', '惧': '懼', '惨': '慘', '惩': '懲', '惫': '憊', '惬': '愜', '惭': '慚', '惯': '慣', '愤': '憤', '愿': '願',
    '戏': '戲', '战': '戰', '户': '戶', '扎': '紮', '执': '執', '扩': '擴', '扫': '掃', '扬': '揚', '扰': '擾', '抚': '撫',
    '抛': '拋', '抢': '搶', '护': '護', '报': '報', '担': '擔', '拟': '擬', '拢': '攏', '拣': '揀', '拥': '擁', '拨': '撥',
    '择': '擇', '挂': '掛', '挚': '摯', '挛': '攣', '挜': '掗', '挥': '揮', '挠': '撓', '挡': '擋', '挣': '掙', '挤': '擠',
    '挥': '揮', '损': '損', '换': '換', '据': '據', '掳': '擄', '掴': '摑', '掷': '擲', '掸': '撣', '掺': '摻', '揽': '攬',
    '揿': '撳', '搀': '攙', '搁': '擱', '搂': '摟', '搅': '攪', '携': '攜', '摄': '攝', '摆': '擺', '摇': '搖', '摈': '擯',
    '摊': '攤', '撄': '攖', '撑': '撐', '撵': '攆', '撷': '擷', '撸': '擼', '撺': '攛', '擞': '擻', '攒': '攢', '敌': '敵',
    '敛': '斂', '数': '數', '斋': '齋', '斗': '鬥', '斩': '斬', '断': '斷', '无': '無', '旧': '舊', '时': '時', '旷': '曠',
    '昙': '曇', '昼': '晝', '显': '顯', '晋': '晉', '晒': '曬', '晓': '曉', '暂': '暫', '术': '術', '机': '機', '杀': '殺',
    '杂': '雜', '权': '權', '条': '條', '来': '來', '杨': '楊', '杰': '傑', '极': '極', '构': '構', '枞': '樅', '枢': '樞',
    '枪': '槍', '枫': '楓', '柜': '櫃', '柠': '檸', '柽': '檉', '栈': '棧', '标': '標', '栉': '櫛', '栋': '棟', '栌': '櫨',
    '栏': '欄', '树': '樹', '栖': '棲', '样': '樣', '核': '覈', '桠': '椏', '桡': '橈', '桥': '橋', '桦': '樺', '桧': '檜',
    '梦': '夢', '检': '檢', '棂': '欞', '椁': '槨', '椟': '櫝', '椠': '槧', '椭': '橢', '楼': '樓', '榄': '欖', '榇': '櫬',
    '榈': '櫚', '榉': '櫸', '槛': '檻', '槟': '檳', '横': '橫', '樱': '櫻', '橥': '櫫', '欢': '歡', '欧': '歐', '歼': '殲',
    '殁': '歿', '残': '殘', '殒': '殞', '殓': '殮', '殚': '殫', '殡': '殯', '殴': '毆', '毁': '毀', '毂': '轂', '毕': '畢',
    '毙': '斃', '毡': '氈', '气': '氣', '氢': '氫', '氩': '氬', '汇': '匯', '汉': '漢', '汤': '湯', '沟': '溝', '没': '沒',
    '沣': '灃', '沤': '漚', '沥': '瀝', '沦': '淪', '沧': '滄', '沪': '滬', '泞': '濘', '泪': '淚', '泶': '澩', '泷': '瀧',
    '泸': '瀘', '泺': '濼', '泻': '瀉', '泼': '潑', '泽': '澤', '洁': '潔', '洒': '灑', '洼': '窪', '浃': '浹', '浅': '淺',
    '浆': '漿', '浇': '澆', '浈': '湞', '浊': '濁', '测': '測', '济': '濟', '浏': '瀏', '浐': '滻', '浑': '渾', '浓': '濃',
    '涂': '塗', '涌': '湧', '涛': '濤', '涝': '澇', '涞': '淶', '涟': '漣', '涠': '潿', '涡': '渦', '涣': '渙', '涤': '滌',
    '润': '潤', '涧': '澗', '涨': '漲', '涩': '澀', '淀': '澱', '渊': '淵', '渌': '淥', '渍': '漬', '渎': '瀆', '渐': '漸',
    '渔': '漁', '渖': '瀋', '渗': '滲', '温': '溫', '湾': '灣', '湿': '濕', '溃': '潰', '溅': '濺', '滗': '潷', '滚': '滾',
    '滞': '滯', '滟': '灧', '满': '滿', '滢': '瀅', '滤': '濾', '滥': '濫', '滨': '濱', '滩': '灘', '滪': '澦', '漤': '灠',
    '潆': '瀠', '潇': '瀟', '潋': '瀲', '潍': '濰', '潜': '潛', '潴': '瀦', '澜': '瀾', '濑': '瀨', '灏': '灝', '灭': '滅',
    '灯': '燈', '灵': '靈', '灾': '災', '灿': '燦', '炉': '爐', '点': '點', '炼': '煉', '烁': '爍', '烂': '爛', '烃': '烴',
    '热': '熱', '焕': '煥', '焖': '燜', '烟': '煙', '烦': '煩', '烧': '燒', '烨': '燁', '烩': '燴', '烫': '燙', '烬': '燼',
    '爱': '愛', '爷': '爺', '牵': '牽', '牺': '犧', '状': '狀', '犹': '猶', '狈': '狽', '狝': '獮', '独': '獨', '狭': '狹',
    '狮': '獅', '狯': '獪', '狰': '猙', '狱': '獄', '狲': '猻', '猃': '獫', '猎': '獵', '猪': '豬', '猫': '貓', '献': '獻',
    '獭': '獺', '玛': '瑪', '环': '環', '现': '現', '玱': '瑲', '玺': '璽', '珐': '琺', '珑': '瓏', '珰': '璫', '琏': '璉',
    '琐': '瑣', '琼': '瓊', '瑶': '瑤', '电': '電', '画': '畫', '畅': '暢', '畴': '疇', '疗': '療', '疟': '瘧', '疠': '癘',
    '疡': '瘍', '疮': '瘡', '疯': '瘋', '痈': '癰', '痉': '痙', '痒': '癢', '痨': '癆', '痪': '瘓', '痫': '癇', '瘅': '癉',
    '瘗': '瘞', '瘪': '癟', '瘫': '癱', '瘾': '癮', '瘿': '癭', '癞': '癩', '癣': '癬', '皱': '皺', '皲': '皸', '盏': '盞',
    '盐': '鹽', '监': '監', '盖': '蓋', '盗': '盜', '盘': '盤', '眍': '瞘', '眦': '眥', '眬': '矓', '着': '著', '睁': '睜',
    '睐': '睞', '瞒': '瞞', '瞩': '矚', '矫': '矯', '矶': '磯', '矿': '礦', '码': '碼', '砖': '磚', '砗': '硨', '砚': '硯',
    '硕': '碩', '碍': '礙', '确': '確', '礼': '禮', '祎': '禕', '祢': '禰', '祯': '禎', '祷': '禱', '祸': '禍', '禀': '稟',
    '离': '離', '秃': '禿', '秆': '稈', '种': '種', '积': '積', '称': '稱', '稳': '穩', '穑': '穡', '穷': '窮', '窃': '竊',
    '窍': '竅', '窑': '窯', '窜': '竄', '窝': '窩', '窥': '窺', '窦': '竇', '竞': '競', '笃': '篤', '笋': '筍', '笔': '筆',
    '笺': '箋', '筑': '築', '筛': '篩', '筝': '箏', '筹': '籌', '签': '簽', '简': '簡', '箓': '籙', '箦': '簀', '箧': '篋',
    '箨': '籜', '箩': '籮', '箪': '簞', '箫': '簫', '篑': '簣', '篓': '簍', '篮': '籃', '篱': '籬', '簖': '籪', '籁': '籟',
    '粤': '粵', '粪': '糞', '粮': '糧', '紧': '緊', '纠': '糾', '红': '紅', '纣': '紂', '纤': '纖', '约': '約', '级': '級',
    '纪': '紀', '纫': '紉', '纬': '緯', '纯': '純', '纱': '紗', '纲': '綱', '纳': '納', '纵': '縱', '纶': '綸', '纷': '紛',
    '纸': '紙', '纹': '紋', '纺': '紡', '纽': '紐', '线': '線', '练': '練', '组': '組', '绅': '紳', '细': '細', '织': '織',
    '终': '終', '绊': '絆', '绍': '紹', '绎': '繹', '经': '經', '绑': '綁', '绒': '絨', '结': '結', '绕': '繞', '绘': '繪',
    '给': '給', '绚': '絢', '络': '絡', '绝': '絕', '绞': '絞', '统': '統', '绢': '絹', '绣': '繡', '绥': '綏', '继': '繼',
    '绩': '績', '绪': '緒', '续': '續', '绰': '綽', '绳': '繩', '维': '維', '绵': '綿', '绷': '繃', '绸': '綢', '综': '綜',
    '绽': '綻', '绿': '綠', '缀': '綴', '缄': '緘', '缅': '緬', '缆': '纜', '缇': '緹', '缈': '緲', '缉': '緝', '缎': '緞',
    '缓': '緩', '缔': '締', '缕': '縷', '编': '編', '缘': '緣', '缚': '縛', '缛': '縟', '缜': '縝', '缝': '縫', '缟': '縞',
    '缠': '纏', '缡': '縭', '缢': '縊', '缤': '繽', '缥': '縹', '缦': '縵', '缧': '縲', '缨': '纓', '缩': '縮', '缪': '繆',
    '缫': '繅', '缭': '繚', '缮': '繕', '缯': '繒', '缴': '繳', '缵': '纘', '罢': '罷', '罗': '羅', '罚': '罰', '罴': '羆',
    '羁': '羈', '羟': '羥', '羡': '羨', '翘': '翹', '耢': '耮', '圣': '聖', '联': '聯', '聪': '聰', '肃': '肅', '肠': '腸',
    '肤': '膚', '肮': '骯', '肴': '餚', '肾': '腎', '肿': '腫', '胀': '脹', '胁': '脅', '胆': '膽', '胜': '勝', '胡': '鬍',
    '胧': '朧', '胨': '腖', '胪': '臚', '胫': '脛', '胶': '膠', '脉': '脈', '脍': '膾', '脏': '臟', '脐': '臍', '脑': '腦',
    '脓': '膿', '脸': '臉', '腊': '臘', '腌': '醃', '腻': '膩', '腾': '騰', '膑': '臏', '臜': '臢', '舆': '輿', '舣': '艤',
    '舰': '艦', '舱': '艙', '艰': '艱', '艳': '豔', '艺': '藝', '节': '節', '芈': '羋', '芗': '薌', '芜': '蕪', '芦': '蘆',
    '苁': '蓯', '苇': '葦', '苈': '藶', '苋': '莧', '苌': '萇', '苍': '蒼', '苎': '苧', '苏': '蘇', '苹': '蘋', '茎': '莖',
    '茏': '蘢', '茑': '蔦', '茔': '塋', '茕': '煢', '茧': '繭', '荆': '荊', '荐': '薦', '荙': '薘', '荚': '莢', '荛': '蕘',
    '荜': '蓽', '荞': '蕎', '荟': '薈', '荠': '薺', '荡': '蕩', '荣': '榮', '荤': '葷', '荥': '滎', '荦': '犖', '荧': '熒',
    '荨': '蕁', '荩': '藎', '荪': '蓀', '荫': '蔭', '荬': '蕒', '荭': '葒', '药': '藥', '莅': '蒞', '莱': '萊', '莲': '蓮',
    '获': '獲', '莹': '瑩', '莺': '鶯', '莼': '蓴', '萤': '螢', '营': '營', '萦': '縈', '萧': '蕭', '萨': '薩', '葱': '蔥',
    '蒇': '蕆', '蒉': '蕢', '蒋': '蔣', '蓝': '藍', '蓟': '薊', '蓦': '驀', '蔷': '薔', '蔹': '蘞', '蔺': '藺', '蕲': '蘄',
    '蕴': '蘊', '薮': '藪', '藓': '蘚', '虏': '虜', '虑': '慮', '虚': '虛', '虫': '蟲', '虽': '雖', '虾': '蝦', '蚀': '蝕',
    '蚁': '蟻', '蚂': '螞', '蚕': '蠶', '蚝': '蠔', '蚬': '蜆', '蛊': '蠱', '蛎': '蠣', '蛏': '蟶', '蛮': '蠻', '蛰': '蟄',
    '蛱': '蛺', '蛲': '蟯', '蛳': '螄', '蛴': '蠐', '蜕': '蛻', '蜗': '蝸', '蝇': '蠅', '蝈': '蟈', '蝉': '蟬', '蝎': '蠍',
    '衅': '釁', '衔': '銜', '补': '補', '表': '錶', '衬': '襯', '衮': '袞', '袄': '襖', '袭': '襲', '装': '裝', '裆': '襠',
    '裤': '褲', '褛': '褸', '褴': '襤', '见': '見', '观': '觀', '规': '規', '觅': '覓', '视': '視', '览': '覽', '觉': '覺',
    '觊': '覬', '觋': '覡', '觌': '覿', '觎': '覦', '觏': '覯', '觐': '覲', '觑': '覷', '觞': '觴', '触': '觸', '订': '訂',
    '讣': '訃', '计': '計', '讯': '訊', '讨': '討', '让': '讓', '训': '訓', '议': '議', '讯': '訊', '记': '記', '讲': '講',
    '讳': '諱', '讴': '謳', '讵': '詎', '讶': '訝', '讷': '訥', '许': '許', '讹': '訛', '论': '論', '讼': '訟', '讽': '諷',
    '设': '設', '访': '訪', '诀': '訣', '证': '證', '诂': '詁', '诃': '訶', '评': '評', '诅': '詛', '识': '識', '诈': '詐',
    '诉': '訴', '诊': '診', '词': '詞', '译': '譯', '试': '試', '诗': '詩', '诚': '誠', '话': '話', '诞': '誕', '询': '詢',
    '该': '該', '详': '詳', '诧': '詫', '诨': '諢', '诩': '詡', '诫': '誡', '诬': '誣', '语': '語', '误': '誤', '诱': '誘',
    '诲': '誨', '说': '說', '诵': '誦', '请': '請', '诸': '諸', '诺': '諾', '读': '讀', '课': '課', '谊': '誼', '谋': '謀',
    '谍': '諜', '谎': '謊', '谏': '諫', '谐': '諧', '谑': '謔', '谒': '謁', '谓': '謂', '谕': '諭', '谗': '讒', '谘': '諮',
    '谙': '諳', '谚': '諺', '谛': '諦', '谜': '謎', '谟': '謨', '谠': '讜', '谢': '謝', '谣': '謠', '谤': '謗', '谥': '謚',
    '谦': '謙', '谨': '謹', '谩': '謾', '谪': '謫', '谬': '謬', '谭': '譚', '谱': '譜', '谲': '譎', '谴': '譴', '谵': '譫',
    '谷': '穀', '贝': '貝', '贞': '貞', '负': '負', '贡': '貢', '财': '財', '责': '責', '贤': '賢', '败': '敗', '账': '賬',
    '货': '貨', '质': '質', '贩': '販', '贪': '貪', '贫': '貧', '贬': '貶', '购': '購', '贮': '貯', '贯': '貫', '贰': '貳',
    '贱': '賤', '贲': '賁', '贳': '貰', '贴': '貼', '贵': '貴', '贷': '貸', '贸': '貿', '费': '費', '贺': '賀', '贻': '貽',
    '贼': '賊', '贽': '贄', '贾': '賈', '贿': '賄', '赀': '貲', '赁': '賃', '赂': '賂', '赃': '贓', '资': '資', '赅': '賅',
    '赆': '贐', '赇': '賕', '赈': '賑', '赉': '賚', '赊': '賒', '赋': '賦', '赌': '賭', '赎': '贖', '赏': '賞', '赐': '賜',
    '赔': '賠', '赖': '賴', '赘': '贅', '赚': '賺', '赛': '賽', '赞': '讚', '赠': '贈', '赵': '趙', '赶': '趕', '趋': '趨',
    '趱': '趲', '跃': '躍', '践': '踐', '跶': '躂', '跷': '蹺', '跸': '蹕', '跹': '躚', '跻': '躋', '踊': '踴', '踌': '躊',
    '踪': '蹤', '踬': '躓', '踯': '躑', '蹑': '躡', '蹒': '蹣', '蹰': '躕', '蹿': '躥', '躏': '躪', '车': '車', '轧': '軋',
    '轨': '軌', '轩': '軒', '轫': '軔', '转': '轉', '轮': '輪', '软': '軟', '轰': '轟', '轴': '軸', '轻': '輕', '载': '載',
    '轿': '轎', '较': '較', '辅': '輔', '辆': '輛', '辈': '輩', '辉': '輝', '辊': '輥', '辋': '輞', '辍': '輟', '辎': '輜',
    '辐': '輻', '辑': '輯', '输': '輸', '辕': '轅', '辖': '轄', '辗': '輾', '辘': '轆', '辙': '轍', '辞': '辭', '辫': '辮',
    '边': '邊', '辽': '遼', '达': '達', '迁': '遷', '过': '過', '迈': '邁', '运': '運', '还': '還', '这': '這', '进': '進',
    '远': '遠', '违': '違', '连': '連', '迟': '遲', '选': '選', '逊': '遜', '递': '遞', '逻': '邏', '遗': '遺', '遥': '遙',
    '邓': '鄧', '邮': '郵', '邻': '鄰', '郑': '鄭', '郸': '鄲', '酝': '醞', '酱': '醬', '酽': '釅', '酿': '釀', '释': '釋',
    '里': '裡', '鉴': '鑑', '针': '針', '钉': '釘', '钓': '釣', '钙': '鈣', '钝': '鈍', '钞': '鈔', '钟': '鐘', '钢': '鋼',
    '钠': '鈉', '钥': '鑰', '钦': '欽', '钧': '鈞', '钩': '鉤', '钮': '鈕', '钱': '錢', '钲': '鉦', '钳': '鉗', '钻': '鑽',
    '钾': '鉀', '铁': '鐵', '铃': '鈴', '铅': '鉛', '铉': '鉉', '铐': '銬', '铒': '鉺', '铓': '鋩', '铜': '銅', '铝': '鋁',
    '铡': '鍘', '铭': '銘', '铲': '鏟', '银': '銀', '铺': '鋪', '链': '鏈', '销': '銷', '锁': '鎖', '锄': '鋤', '锅': '鍋',
    '锈': '鏽', '锋': '鋒', '锐': '銳', '锑': '銻', '锒': '鋃', '错': '錯', '锚': '錨', '锡': '錫', '锣': '鑼', '锤': '錘',
    '锦': '錦', '锨': '鍁', '锭': '錠', '键': '鍵', '锯': '鋸', '锰': '錳', '锹': '鍬', '锻': '鍛', '镀': '鍍', '镁': '鎂',
    '镂': '鏤', '镇': '鎮', '镊': '鑷', '镌': '鐫', '镍': '鎳', '镏': '鎦', '镜': '鏡', '镖': '鏢', '镛': '鏞', '镞': '鏃',
    '镟': '鏇', '镡': '鐔', '镣': '鐐', '镦': '鐓', '镧': '鑭', '镨': '鐠', '镰': '鐮', '镶': '鑲', '长': '長', '门': '門',
    '闭': '閉', '问': '問', '闯': '闖', '闲': '閒', '间': '間', '闵': '閔', '闷': '悶', '闸': '閘', '闹': '鬧', '闻': '聞',
    '闽': '閩', '阀': '閥', '阁': '閣', '阅': '閱', '队': '隊', '阳': '陽', '阴': '陰', '阵': '陣', '阶': '階', '际': '際',
    '陆': '陸', '陈': '陳', '陉': '陘', '陕': '陝', '陧': '隉', '随': '隨', '险': '險', '隐': '隱', '隶': '隸', '难': '難',
    '雏': '雛', '雠': '讎', '雳': '靂', '雾': '霧', '霁': '霽', '霉': '黴', '静': '靜', '靥': '靨', '鞑': '韃', '鞒': '鞽',
    '韦': '韋', '韧': '韌', '韩': '韓', '页': '頁', '顶': '頂', '顷': '頃', '项': '項', '顺': '順', '须': '須', '顾': '顧',
    '顿': '頓', '颁': '頒', '颂': '頌', '预': '預', '领': '領', '颊': '頰', '频': '頻', '颗': '顆', '题': '題', '额': '額',
    '颜': '顏', '风': '風', '飒': '颯', '飘': '飄', '飞': '飛', '饥': '飢', '饭': '飯', '饮': '飲', '饯': '餞', '饰': '飾',
    '饱': '飽', '饲': '飼', '饶': '饒', '饺': '餃', '饼': '餅', '饿': '餓', '馁': '餒', '馆': '館', '馈': '饋', '馋': '饞',
    '馒': '饅', '马': '馬', '驭': '馭', '驰': '馳', '驱': '驅', '驳': '駁', '驴': '驢', '驶': '駛', '驹': '駒', '驻': '駐',
    '驼': '駝', '驾': '駕', '骂': '罵', '骄': '驕', '骆': '駱', '骇': '駭', '验': '驗', '骏': '駿', '骑': '騎', '骗': '騙',
    '骚': '騷', '骡': '騾', '骤': '驟', '骥': '驥', '骧': '驤', '髅': '髏', '体': '體', '髋': '髖', '髌': '髕', '鬓': '鬢',
    '魇': '魘', '鱼': '魚', '鲁': '魯', '鲍': '鮑', '鲜': '鮮', '鲤': '鯉', '鲲': '鯤', '鳄': '鱷', '鳌': '鰲', '鸟': '鳥',
    '鸡': '雞', '鸣': '鳴', '鸥': '鷗', '鸦': '鴉', '鸭': '鴨', '鸯': '鴦', '鸳': '鴛', '鸽': '鴿', '鸿': '鴻', '鹃': '鵑',
    '鹅': '鵝', '鹊': '鵲', '鹏': '鵬', '鹤': '鶴', '鹰': '鷹', '麦': '麥', '黄': '黃', '齐': '齊', '齿': '齒', '龙': '龍',
    '龟': '龜'
};

const toTraditionalChinese = (value) => String(value || '').replace(/[\u4e00-\u9fff]/g, (char) => simplifiedToTraditionalMap[char] || char);
const normalizeText = (value) => toTraditionalChinese(value).trim().replace(/\s+/g, '').slice(0, MAX_BLESSING_LENGTH);

const createVector2 = () => {
    if (THREE) return new THREE.Vector2(0, 0);
    return {
        x: 0,
        y: 0,
        set(x, y) { this.x = x; this.y = y; return this; },
        lerp(target, alpha) {
            this.x += (target.x - this.x) * alpha;
            this.y += (target.y - this.y) * alpha;
            return this;
        },
        multiplyScalar(value) { this.x *= value; this.y *= value; return this; }
    };
};

class ThreeFlameStage {
    constructor({ canvas, fallback }) {
        this.canvas = canvas;
        this.fallback = fallback;
        this.enabled = Boolean(canvas);
        this.mode = 'three';
        this.canvasContext = null;
        this.canvasParticles = [];
        this.canvasSparks = [];
        this.canvasAnimation = null;
        this.canvasLastTime = 0;
        this.canvasMessagePhase = 0;
        this.referenceImage = null;
        this.referenceMaskCanvas = null;
        this.referenceImageLoaded = false;
        this.clock = THREE ? new THREE.Clock() : null;
        this.pointer = createVector2();
        this.targetPointer = createVector2();
        this.intensity = 0.78;
        this.targetIntensity = 0.9;
        this.burst = 0;
        this.targetBurst = 0;
        this.messages = [];
        this.textSprites = [];
        this.splineLines = [];
        this.splineMeta = [];
        this.flameTongues = [];
        this.referenceFlameField = null;
        this.referenceFlameUniforms = null;
        this.sparkBursts = [];
        this.resizeObserver = null;

        if (!this.enabled) {
            this.showFallback();
            return;
        }

        if (!THREE || prefersReducedMotion || !this.hasWebGL()) {
            this.mode = 'canvas';
            this.initCanvasFallback();
            this.bindCanvasEvents();
            return;
        }

        this.initScene();
        this.bindEvents();
        this.resize();
        this.renderer.setAnimationLoop(() => this.render());
    }


    initCanvasFallback() {
        this.canvasContext = this.canvas.getContext('2d', { alpha: true });
        if (!this.canvasContext) {
            this.showFallback();
            return;
        }
        this.resizeCanvasFallback();
        const count = window.innerWidth < 620 ? 58 : 88;
        this.canvasParticles = Array.from({ length: count }, () => this.createCanvasParticle(true));
        this.loadCanvasReference();
        this.canvasLoop = (time) => {
            const delta = Math.min((time - (this.canvasLastTime || time)) / 1000, 0.04);
            this.canvasLastTime = time;
            this.renderCanvasFallback(delta, time / 1000);
            this.canvasAnimation = requestAnimationFrame(this.canvasLoop);
        };
        this.canvasAnimation = requestAnimationFrame(this.canvasLoop);
    }

    loadCanvasReference() {
        this.referenceImage = new Image();
        this.referenceImage.onload = () => {
            this.referenceMaskCanvas = this.createReferenceMaskCanvas(this.referenceImage);
            this.referenceImageLoaded = true;
        };
        this.referenceImage.src = 'center-img.png';
    }

    createReferenceMaskCanvas(image) {
        const canvas = document.createElement('canvas');
        const width = image.naturalWidth || image.width;
        const height = image.naturalHeight || image.height;
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx || !width || !height) return canvas;

        ctx.drawImage(image, 0, 0, width, height);
        try {
            const pixels = ctx.getImageData(0, 0, width, height);
            const data = pixels.data;
            for (let i = 0; i < data.length; i += 4) {
                const pixel = i / 4;
                const x = (pixel % width) / width;
                const y = Math.floor(pixel / width) / height;
                const dx = (x - 0.52) / 0.42;
                const dy = (y - 0.66) / 0.5;
                const radial = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
                const luminance = Math.max(data[i], data[i + 1], data[i + 2]);
                const brightFire = Math.max(0, Math.min(1, (luminance - 72) / 150));
                const alpha = Math.pow(brightFire, 1.35) * Math.pow(radial, 0.72);
                data[i] = Math.min(255, data[i] * 1.22 + 18);
                data[i + 1] = Math.min(255, data[i + 1] * 0.98 + 10);
                data[i + 2] = Math.min(255, data[i + 2] * 0.66);
                data[i + 3] = Math.round(alpha * 255);
            }
            ctx.putImageData(pixels, 0, 0);
        } catch (_) {
            ctx.clearRect(0, 0, width, height);
            ctx.drawImage(image, 0, 0, width, height);
        }
        return canvas;
    }

    createCanvasParticle(randomY = false) {
        return {
            x: (Math.random() - 0.5) * 0.8,
            y: randomY ? Math.random() : 0,
            r: 1.8 + Math.random() * 7,
            vx: (Math.random() - 0.5) * 0.3,
            vy: 0.18 + Math.random() * 0.52,
            phase: Math.random() * Math.PI * 2,
            hue: Math.random()
        };
    }

    bindCanvasEvents() {
        const updatePointer = (event) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
            this.targetPointer.set(x, y);
            this.targetIntensity = 1.18;
        };
        this.canvas.addEventListener('pointermove', updatePointer, { passive: true });
        this.canvas.addEventListener('pointerdown', (event) => {
            updatePointer(event);
            this.boost('');
        }, { passive: true });
        window.addEventListener('resize', () => this.resizeCanvasFallback(), { passive: true });
    }

    resizeCanvasFallback() {
        if (!this.canvasContext) return;
        const dpr = 1;
        const width = this.canvas.clientWidth || window.innerWidth;
        const height = this.canvas.clientHeight || window.innerHeight;
        this.canvas.width = Math.floor(width * dpr);
        this.canvas.height = Math.floor(height * dpr);
        this.canvasContext.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    renderCanvasFallback(delta, time) {
        const ctx = this.canvasContext;
        if (!ctx) return;
        const width = this.canvas.clientWidth || window.innerWidth;
        const height = this.canvas.clientHeight || window.innerHeight;
        if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return;
        if (!Number.isFinite(this.intensity)) this.intensity = 0.86;
        if (!Number.isFinite(this.targetIntensity)) this.targetIntensity = 0.86;
        ctx.clearRect(0, 0, width, height);
        this.pointer.lerp(this.targetPointer, 0.055);
        this.targetPointer.multiplyScalar(0.985);
        this.intensity += (this.targetIntensity - this.intensity) * 0.05;
        this.targetIntensity += (0.86 - this.targetIntensity) * 0.02;
        this.burst += (this.targetBurst - this.burst) * 0.14;
        this.targetBurst *= 0.98;

        const cx = width * (width < 620 ? 0.56 : 0.62) + this.pointer.x * 28;
        const baseY = height * 0.77;
        const flameHeight = height * (0.44 + this.intensity * 0.1 + this.burst * 0.08);
        const baseWidth = Math.min(width * 0.34, 250) * (0.9 + this.intensity * 0.08 + this.burst * 0.08);

        this.drawReferenceFirePlate(ctx, width, height, cx, baseY, flameHeight, time);
        this.drawCanvasSmoke(ctx, cx, baseY, flameHeight, baseWidth, time);

        const aura = ctx.createRadialGradient(cx, baseY - flameHeight * 0.25, 0, cx, baseY - flameHeight * 0.25, flameHeight * 0.86);
        aura.addColorStop(0, `rgba(255, 240, 176, ${0.34 + this.intensity * 0.12 + this.burst * 0.24})`);
        aura.addColorStop(0.44, `rgba(255, 72, 29, ${0.24 + this.burst * 0.18})`);
        aura.addColorStop(1, 'rgba(5, 3, 10, 0)');
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, width, height);

        this.canvasParticles.forEach((p) => {
            p.y += p.vy * delta * (0.82 + this.intensity * 0.55);
            p.x += (p.vx + Math.sin(time * 1.6 + p.phase) * 0.08 + this.pointer.x * 0.05) * delta;
            if (p.y > 1.02) Object.assign(p, this.createCanvasParticle(false));
            const t = p.y;
            const taper = Math.pow(1 - t, 0.72);
            const px = cx + p.x * baseWidth * taper + Math.sin(time * 2 + p.phase + t * 5) * 18 * taper;
            const py = baseY - t * flameHeight;
            const radius = p.r * (0.34 + taper * 1.18) * (0.95 + this.intensity * 0.22);
            if (!Number.isFinite(px) || !Number.isFinite(py) || !Number.isFinite(radius) || radius <= 0) return;
            const g = ctx.createRadialGradient(px, py, 0, px, py, radius);
            const smoke = p.hue > 0.9;
            g.addColorStop(0, smoke ? 'rgba(255, 213, 129, 0.26)' : 'rgba(255, 248, 201, 0.52)');
            g.addColorStop(0.34, smoke ? 'rgba(183, 42, 11, 0.2)' : 'rgba(255, 138, 31, 0.36)');
            g.addColorStop(1, 'rgba(255, 77, 29, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(px, py, radius, 0, Math.PI * 2);
            ctx.fill();
        });

        this.drawRealisticFlameTongues(ctx, cx, baseY, flameHeight, baseWidth, time);
        this.drawCanvasSplines(ctx, cx, baseY, flameHeight, baseWidth, time);
        this.updateCanvasSparks(ctx, delta);
        this.drawCanvasMessages(ctx, cx, baseY, time);
        ctx.globalCompositeOperation = 'source-over';
    }

    drawReferenceFirePlate(ctx, width, height, cx, baseY, flameHeight, time) {
        if (!this.referenceImageLoaded || !this.referenceImage) return;
        const image = this.referenceMaskCanvas || this.referenceImage;
        const aspect = image.naturalWidth / image.naturalHeight || 0.84;
        const targetHeight = Math.min(height * 0.76, width * 1.08);
        const targetWidth = targetHeight * aspect;
        const flicker = 0.11 + Math.sin(time * 2.6) * 0.02 + this.intensity * 0.025;
        const dx = cx - targetWidth * 0.5 + Math.sin(time * 0.9) * 6;
        const dy = baseY - targetHeight * 0.86 + Math.cos(time * 1.1) * 4;

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = Math.max(0.24, Math.min(0.44, flicker + 0.22));
        if ('filter' in ctx) {
            ctx.filter = 'saturate(1.28) contrast(1.12) brightness(0.95) blur(0.25px)';
        }
        ctx.drawImage(image, dx, dy, targetWidth, targetHeight);
        ctx.restore();
    }

    drawCanvasSmoke(ctx, cx, baseY, flameHeight, baseWidth, time) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        for (let i = 0; i < 18; i++) {
            const phase = i * 0.73;
            const t = (time * (0.025 + (i % 5) * 0.006) + i * 0.083) % 1;
            const rise = Math.pow(t, 0.82);
            const x = cx + Math.sin(time * 0.42 + phase) * baseWidth * (0.18 + rise * 0.46) + this.pointer.x * 18 * (1 - rise);
            const y = baseY - flameHeight * (0.18 + rise * 0.86);
            const radius = baseWidth * (0.18 + rise * 0.38) * (0.85 + Math.sin(time + phase) * 0.12);
            const alpha = (1 - rise) * 0.1 + 0.035;
            const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
            g.addColorStop(0, `rgba(126, 104, 78, ${alpha})`);
            g.addColorStop(0.54, `rgba(74, 62, 52, ${alpha * 0.55})`);
            g.addColorStop(1, 'rgba(74, 62, 52, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    drawRealisticFlameTongues(ctx, cx, baseY, flameHeight, baseWidth, time) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.34;

        for (let i = 0; i < 9; i++) {
            const order = i - 4;
            const side = order / 4;
            const absSide = Math.abs(side);
            const phase = i * 0.91;
            const localHeight = flameHeight * (0.26 + (1 - absSide) * 0.24 + (i % 3) * 0.045) * (0.9 + this.intensity * 0.08);
            const localWidth = baseWidth * (0.09 + (1 - absSide) * 0.1) * (0.9 + this.intensity * 0.06);
            const baseX = cx + side * baseWidth * 0.54 + Math.sin(time * 1.6 + phase) * baseWidth * 0.03;
            const tipX = baseX + Math.sin(time * 2.2 + phase) * localWidth * 0.76 + this.pointer.x * localWidth * 0.52;
            const tipY = baseY - localHeight * (0.9 + Math.sin(time * 1.4 + phase) * 0.08);
            const leftBaseX = baseX - localWidth * (0.72 + Math.sin(phase) * 0.1);
            const rightBaseX = baseX + localWidth * (0.72 + Math.cos(phase) * 0.1);

            const gradient = ctx.createLinearGradient(0, baseY, 0, tipY);
            if (absSide < 0.22) {
                gradient.addColorStop(0, 'rgba(255, 255, 226, 0.18)');
                gradient.addColorStop(0.24, 'rgba(255, 221, 101, 0.34)');
                gradient.addColorStop(0.58, 'rgba(255, 118, 31, 0.3)');
                gradient.addColorStop(1, 'rgba(183, 42, 11, 0)');
            } else {
                gradient.addColorStop(0, 'rgba(255, 213, 93, 0.2)');
                gradient.addColorStop(0.38, 'rgba(255, 98, 25, 0.28)');
                gradient.addColorStop(0.72, 'rgba(147, 29, 7, 0.18)');
                gradient.addColorStop(1, 'rgba(147, 29, 7, 0)');
            }

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.moveTo(leftBaseX, baseY + localWidth * 0.05);
            ctx.bezierCurveTo(
                baseX - localWidth * (1.08 - absSide * 0.24),
                baseY - localHeight * 0.28,
                tipX - localWidth * 0.42,
                baseY - localHeight * 0.64,
                tipX,
                tipY
            );
            ctx.bezierCurveTo(
                tipX + localWidth * 0.36,
                baseY - localHeight * 0.66,
                baseX + localWidth * (1.02 - absSide * 0.2),
                baseY - localHeight * 0.24,
                rightBaseX,
                baseY + localWidth * 0.04
            );
            ctx.closePath();
            ctx.fill();
        }

        const core = ctx.createRadialGradient(cx, baseY - flameHeight * 0.16, 0, cx, baseY - flameHeight * 0.16, baseWidth * 0.58);
        core.addColorStop(0, 'rgba(255, 255, 226, 0.12)');
        core.addColorStop(0.34, 'rgba(255, 211, 93, 0.2)');
        core.addColorStop(1, 'rgba(255, 138, 31, 0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.ellipse(cx, baseY - flameHeight * 0.1, baseWidth * 0.38, flameHeight * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    drawCanvasSplines(ctx, cx, baseY, flameHeight, baseWidth, time) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (let line = 0; line < 8; line++) {
            const side = line % 2 === 0 ? 1 : -1;
            const phase = line * 0.8;
            ctx.beginPath();
            for (let i = 0; i <= 56; i++) {
                const t = i / 56;
                const taper = Math.pow(1 - t, 0.72);
                const x = cx + side * baseWidth * (0.32 + line * 0.035) * taper + Math.sin(time * 1.2 + phase + t * 7) * 22 * taper;
                const y = baseY - t * flameHeight * (0.74 + (line % 3) * 0.08) + Math.cos(time + phase + t * 8) * 8;
                if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = line % 3 === 0 ? 'rgba(28, 12, 5, 0.45)' : line % 3 === 1 ? 'rgba(255, 184, 72, 0.25)' : 'rgba(255, 247, 223, 0.13)';
            ctx.lineWidth = line % 3 === 0 ? 1.2 : 0.9;
            ctx.shadowBlur = 10;
            ctx.shadowColor = 'rgba(255, 130, 31, 0.34)';
            ctx.stroke();
        }
        ctx.restore();
    }

    updateCanvasSparks(ctx, delta) {
        this.canvasSparks = this.canvasSparks.filter((spark) => {
            spark.age += delta;
            spark.x += spark.vx * delta;
            spark.y += spark.vy * delta;
            spark.vy += 160 * delta;
            const alpha = Math.max(0, 1 - spark.age / spark.life);
            ctx.fillStyle = `rgba(255, 218, 104, ${alpha})`;
            ctx.beginPath();
            ctx.arc(spark.x, spark.y, spark.size * alpha, 0, Math.PI * 2);
            ctx.fill();
            return alpha > 0;
        });
    }

    drawCanvasMessages(ctx, cx, baseY, time) {
        if (!this.messages.length) return;
        ctx.save();
        this.messages.slice(0, 6).forEach((message, index) => {
            const angle = time * 0.34 + index * 0.92;
            const radius = 92 + (index % 3) * 34;
            const x = cx + Math.cos(angle) * radius;
            const y = baseY - 180 - index * 28 + Math.sin(angle * 1.4) * 22;
            this.drawVerticalBlessingText(ctx, message, x, y, {
                fontSize: 21,
                rowsPerColumn: 10,
                rowGap: 25,
                columnGap: 27,
                alpha: 0.72 + Math.sin(time * 1.7 + index) * 0.12,
                shadowBlur: 10
            });
        });
        ctx.restore();
    }

    getVerticalTextMetrics(message, options = {}) {
        const chars = Array.from(normalizeText(message));
        const rowsPerColumn = options.rowsPerColumn || 12;
        const fontSize = options.fontSize || 28;
        const rowGap = options.rowGap || fontSize * 1.18;
        const columnGap = options.columnGap || fontSize * 1.26;
        const paddingX = options.paddingX || Math.round(fontSize * 1.05);
        const paddingY = options.paddingY || Math.round(fontSize * 1.08);
        const columns = Math.max(1, Math.ceil(Math.max(chars.length, 1) / rowsPerColumn));
        const rows = Math.min(rowsPerColumn, Math.max(chars.length, 1));
        const width = Math.ceil(paddingX * 2 + fontSize + Math.max(0, columns - 1) * columnGap);
        const height = Math.ceil(paddingY * 2 + fontSize + Math.max(0, rows - 1) * rowGap);
        return { chars, rowsPerColumn, fontSize, rowGap, columnGap, paddingX, paddingY, columns, rows, width, height };
    }

    drawVerticalBlessingText(ctx, message, x, y, options = {}) {
        const metrics = this.getVerticalTextMetrics(message, options);
        const { chars, rowsPerColumn, fontSize, rowGap, columnGap, columns } = metrics;
        if (!chars.length) return metrics;

        ctx.save();
        ctx.font = `${fontSize}px HuiWen, "Noto Serif SC", "Songti SC", serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = options.lineWidth || Math.max(1.6, fontSize * 0.07);
        ctx.shadowColor = options.shadowColor || 'rgba(255, 213, 93, 0.7)';
        ctx.shadowBlur = options.shadowBlur ?? 12;
        ctx.strokeStyle = options.strokeStyle || 'rgba(255, 232, 151, 0.58)';
        ctx.fillStyle = options.fillStyle || `rgba(22, 11, 5, ${options.alpha ?? 0.92})`;

        const firstColumnX = x + ((columns - 1) * columnGap) / 2;
        chars.forEach((char, index) => {
            const column = Math.floor(index / rowsPerColumn);
            const row = index % rowsPerColumn;
            const rowCount = Math.min(rowsPerColumn, chars.length - column * rowsPerColumn);
            const columnTop = y - ((rowCount - 1) * rowGap) / 2;
            const charX = firstColumnX - column * columnGap;
            const charY = columnTop + row * rowGap;
            ctx.strokeText(char, charX, charY);
            ctx.fillText(char, charX, charY);
        });
        ctx.restore();
        return metrics;
    }

    hasWebGL() {
        try {
            const testCanvas = document.createElement('canvas');
            return Boolean(window.WebGLRenderingContext && (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')));
        } catch (_) {
            return false;
        }
    }

    showFallback() {
        if (this.canvas) this.canvas.style.display = 'none';
        if (this.fallback) this.fallback.style.display = 'grid';
    }

    initScene() {
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x05030a, 0.055);

        this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
        this.camera.position.set(0, 1.2, 9.5);

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.18;

        const ambient = new THREE.AmbientLight(0xffd89d, 0.28);
        this.scene.add(ambient);

        const key = new THREE.PointLight(0xff6a1f, 32, 18, 2.2);
        key.position.set(0, 0.9, 2.4);
        this.scene.add(key);
        this.keyLight = key;

        const rim = new THREE.PointLight(0xffb66d, 3.4, 12, 2.8);
        rim.position.set(-3.4, 2.4, 2.2);
        this.scene.add(rim);

        this.createReferencePlate();
        this.createReferenceFlameField();
        this.createFlameParticles();
        this.createInnerCore();
        this.createSmokeLayer();
        this.createSplineLines();
        this.createGroundGlow();
    }

    createReferencePlate() {
        const texture = new THREE.TextureLoader().load('center-img.png');
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;

        const geometry = new THREE.PlaneGeometry(4.5, 5.38);
        this.referenceUniforms = {
            uMap: { value: texture },
            uTime: { value: 0 },
            uBurst: { value: 0 },
            uOpacity: { value: 0.28 }
        };
        const material = new THREE.ShaderMaterial({
            uniforms: this.referenceUniforms,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            vertexShader: `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform sampler2D uMap;
                uniform float uTime;
                uniform float uBurst;
                uniform float uOpacity;
                varying vec2 vUv;
                void main() {
                    vec4 tex = texture2D(uMap, vUv);
                    float luminance = max(max(tex.r, tex.g), tex.b);
                    float referenceMask = smoothstep(0.18, 0.68, luminance);
                    float centerDistance = distance(vUv, vec2(0.52, 0.58));
                    float radialMask = 1.0 - smoothstep(0.32, 0.66, centerDistance);
                    float heatWave = sin((vUv.y + uTime * 0.11) * 42.0 + sin(vUv.x * 18.0)) * 0.035;
                    float flicker = 0.82 + sin(uTime * 2.2) * 0.08 + sin(uTime * 6.4 + vUv.y * 9.0) * 0.04;
                    vec3 warmFire = tex.rgb * vec3(1.44 + uBurst * 0.44, 0.96 + uBurst * 0.2, 0.54);
                    float alpha = referenceMask * radialMask * uOpacity * (flicker + heatWave + uBurst * 0.42);
                    gl_FragColor = vec4(warmFire, alpha);
                }
            `
        });
        this.referencePlate = new THREE.Mesh(geometry, material);
        this.referencePlate.position.set(1.06, -0.18, -0.82);
        this.scene.add(this.referencePlate);
    }

    createReferenceFlameField() {
        const image = new Image();
        image.onload = () => {
            const samples = this.sampleReferenceFirePixels(image, window.innerWidth < 620 ? 1200 : 2100);
            if (!samples.length) return;

            const positions = new Float32Array(samples.length * 3);
            const seeds = new Float32Array(samples.length);
            const sizes = new Float32Array(samples.length);
            const heat = new Float32Array(samples.length);
            const colors = new Float32Array(samples.length * 3);

            samples.forEach((sample, index) => {
                positions[index * 3] = sample.x;
                positions[index * 3 + 1] = sample.y;
                positions[index * 3 + 2] = sample.z;
                seeds[index] = sample.seed;
                sizes[index] = sample.size;
                heat[index] = sample.heat;

                const c = new THREE.Color(sample.heat > 0.82 ? '#fff6bf' : sample.heat > 0.56 ? '#ffb23b' : '#bd3510');
                colors[index * 3] = c.r;
                colors[index * 3 + 1] = c.g;
                colors[index * 3 + 2] = c.b;
            });

            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
            geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
            geometry.setAttribute('aHeat', new THREE.BufferAttribute(heat, 1));
            geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

            this.referenceFlameUniforms = {
                uTime: { value: 0 },
                uIntensity: { value: this.intensity },
                uBurst: { value: this.burst },
                uPointer: { value: this.pointer },
                uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
            };

            const material = new THREE.ShaderMaterial({
                uniforms: this.referenceFlameUniforms,
                transparent: true,
                depthWrite: false,
                vertexColors: true,
                blending: THREE.AdditiveBlending,
                vertexShader: `
                    uniform float uTime;
                    uniform float uIntensity;
                    uniform float uBurst;
                    uniform vec2 uPointer;
                    uniform float uPixelRatio;
                    attribute float aSeed;
                    attribute float aSize;
                    attribute float aHeat;
                    varying vec3 vColor;
                    varying float vAlpha;
                    void main() {
                        vec3 p = position;
                        float h = clamp((p.y + 2.4) / 5.2, 0.0, 1.0);
                        float low = 1.0 - h;
                        float flameNoise = sin(uTime * (1.6 + aHeat * 1.4) + aSeed) * 0.08;
                        float lick = sin(uTime * 2.2 + aSeed * 0.6 + h * 10.0) * (0.04 + low * 0.16);
                        p.x += (flameNoise + lick + uPointer.x * low * 0.16) * (0.65 + uIntensity * 0.28 + uBurst * 0.55);
                        p.y += sin(uTime * 2.6 + aSeed * 0.47) * 0.04 + uBurst * (0.28 + h * 0.52);
                        p.z += cos(uTime * 1.1 + aSeed) * 0.045 + uPointer.y * low * 0.08;
                        vColor = color * (0.9 + uBurst * 0.48 + aHeat * 0.28);
                        vAlpha = (0.18 + aHeat * 0.58) * (0.78 + uIntensity * 0.22 + uBurst * 0.48);
                        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
                        gl_PointSize = aSize * uPixelRatio * (0.7 + uIntensity * 0.24 + uBurst * 0.8) * (1.0 / max(0.8, -mvPosition.z));
                        gl_Position = projectionMatrix * mvPosition;
                    }
                `,
                fragmentShader: `
                    varying vec3 vColor;
                    varying float vAlpha;
                    void main() {
                        vec2 uv = gl_PointCoord.xy - 0.5;
                        float d = length(uv);
                        float core = smoothstep(0.48, 0.04, d);
                        float feather = smoothstep(0.5, 0.24, d) * 0.28;
                        gl_FragColor = vec4(vColor, (core + feather) * vAlpha);
                    }
                `
            });

            this.referenceFlameField = new THREE.Points(geometry, material);
            this.referenceFlameField.position.set(1.06, -0.04, -0.18);
            this.scene.add(this.referenceFlameField);
        };
        image.src = 'center-img.png';
    }

    sampleReferenceFirePixels(image, maxCount = 1800) {
        const canvas = document.createElement('canvas');
        const width = 150;
        const height = Math.round(width * ((image.naturalHeight || image.height) / (image.naturalWidth || image.width)));
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return [];

        ctx.drawImage(image, 0, 0, width, height);
        let data;
        try {
            data = ctx.getImageData(0, 0, width, height).data;
        } catch (_) {
            return [];
        }

        const candidates = [];
        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                const i = (y * width + x) * 4;
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const luminance = Math.max(r, g, b);
                const warm = Math.max(0, r - b * 0.72);
                const center = 1 - Math.min(1, Math.abs(x / width - 0.53) / 0.43);
                const vertical = 1 - y / height;
                const heat = Math.max(0, Math.min(1, ((luminance - 52) / 172) * 0.72 + warm / 520 + center * 0.1));
                const pick = ((x * 37 + y * 17) % 100) / 100;
                if (heat > 0.18 && center > 0 && pick < heat * 0.52) {
                    candidates.push({
                        x: (x / width - 0.52) * 3.9,
                        y: (1 - y / height) * 5.35 - 2.55,
                        z: (Math.sin(x * 0.17 + y * 0.11) * 0.22) - 0.08,
                        heat,
                        seed: x * 13.37 + y * 4.71,
                        size: 5 + heat * 24 + vertical * 8
                    });
                }
            }
        }

        candidates.sort((a, b) => b.heat - a.heat);
        return candidates.slice(0, maxCount);
    }

    createFlameParticles() {
        const count = window.innerWidth < 620 ? 1400 : 2300;
        const positions = new Float32Array(count * 3);
        const seeds = new Float32Array(count);
        const sizes = new Float32Array(count);
        const colors = new Float32Array(count * 3);

        const palette = [
            new THREE.Color('#fff8c9'),
            new THREE.Color('#ffd35d'),
            new THREE.Color('#ff8a1f'),
            new THREE.Color('#ff4d1d'),
            new THREE.Color('#7a1607')
        ];

        for (let i = 0; i < count; i++) {
            const t = Math.random();
            const angle = Math.random() * Math.PI * 2;
            const radius = (1 - t) * (Math.random() * 1.55 + 0.18) + 0.04;
            const height = Math.pow(t, 1.38) * 5.4;
            positions[i * 3] = Math.cos(angle) * radius;
            positions[i * 3 + 1] = height;
            positions[i * 3 + 2] = Math.sin(angle) * radius * 0.72;
            seeds[i] = Math.random() * 1000;
            sizes[i] = 5 + Math.random() * 17 + (1 - t) * 12;

            const c = palette[Math.min(palette.length - 1, Math.floor(t * palette.length))].clone();
            c.lerp(palette[Math.min(palette.length - 1, Math.floor(t * palette.length + 1))] || c, Math.random() * 0.45);
            colors[i * 3] = c.r;
            colors[i * 3 + 1] = c.g;
            colors[i * 3 + 2] = c.b;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
        geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        this.flameUniforms = {
            uTime: { value: 0 },
            uIntensity: { value: this.intensity },
            uPointer: { value: this.pointer },
            uTurbulence: { value: 0.9 },
            uBurst: { value: this.burst },
            uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
        };

        const material = new THREE.ShaderMaterial({
            uniforms: this.flameUniforms,
            transparent: true,
            depthWrite: false,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            vertexShader: `
                uniform float uTime;
                uniform float uIntensity;
                uniform vec2 uPointer;
                uniform float uTurbulence;
                uniform float uBurst;
                uniform float uPixelRatio;
                attribute float aSeed;
                attribute float aSize;
                varying vec3 vColor;
                varying float vAlpha;
                void main() {
                    vec3 p = position;
                    float h = clamp(p.y / 5.4, 0.0, 1.0);
                    float sway = sin(uTime * (1.45 + h * 1.9) + aSeed) * (0.16 + (1.0 - h) * 0.3) * uTurbulence;
                    float twist = cos(uTime * 0.92 + aSeed * 0.73 + h * 9.0) * (0.12 + h * 0.24) * uTurbulence;
                    float breathe = 0.9 + sin(uTime * 2.1 + aSeed) * 0.08 + uIntensity * 0.12 + uBurst * 0.16;
                    p.x = p.x * breathe + sway + uPointer.x * (1.0 - h) * 0.72;
                    p.z = p.z * (0.76 + uIntensity * 0.18) + twist + uPointer.y * (1.0 - h) * 0.34;
                    p.y = p.y * (0.84 + uIntensity * 0.24 + uBurst * 0.12) - 2.55 + uBurst * h * 0.55;
                    vColor = color;
                    vAlpha = smoothstep(1.0, 0.0, h) * (0.5 + uBurst * 0.34) + 0.16;
                    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
                    gl_PointSize = aSize * uPixelRatio * (0.72 + uIntensity * 0.4) * (1.0 / max(0.8, -mvPosition.z));
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,
            fragmentShader: `
                varying vec3 vColor;
                varying float vAlpha;
                void main() {
                    vec2 uv = gl_PointCoord.xy - 0.5;
                    float d = length(uv);
                    float alpha = smoothstep(0.5, 0.06, d) * vAlpha;
                    gl_FragColor = vec4(vColor, alpha);
                }
            `
        });

        this.flame = new THREE.Points(geometry, material);
        this.flame.position.set(1.06, -0.25, 0);
        this.scene.add(this.flame);
    }

    createFlameTongueTexture(isCore) {
        const canvas = document.createElement('canvas');
        canvas.width = 192;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const path = new Path2D();
        path.moveTo(96, 26);
        path.bezierCurveTo(42, 126, 28, 274, 14, 500);
        path.bezierCurveTo(70, 470, 124, 470, 178, 500);
        path.bezierCurveTo(160, 284, 148, 126, 96, 26);
        path.closePath();
        ctx.save();
        ctx.clip(path);

        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        if (isCore) {
            gradient.addColorStop(0, 'rgba(255,255,226,0.98)');
            gradient.addColorStop(0.28, 'rgba(255,214,92,0.86)');
            gradient.addColorStop(0.58, 'rgba(255,113,25,0.58)');
            gradient.addColorStop(1, 'rgba(183,42,11,0)');
        } else {
            gradient.addColorStop(0, 'rgba(255,196,74,0.74)');
            gradient.addColorStop(0.34, 'rgba(255,98,25,0.62)');
            gradient.addColorStop(0.72, 'rgba(128,24,8,0.35)');
            gradient.addColorStop(1, 'rgba(128,24,8,0)');
        }
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const core = ctx.createRadialGradient(96, 420, 0, 96, 420, 112);
        core.addColorStop(0, isCore ? 'rgba(255,255,230,0.7)' : 'rgba(255,211,93,0.42)');
        core.addColorStop(1, 'rgba(255,138,31,0)');
        ctx.fillStyle = core;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    }

    createFlameTongues() {
        const textures = [
            this.createFlameTongueTexture(true),
            this.createFlameTongueTexture(false)
        ];
        for (let i = 0; i < 9; i++) {
            const isCore = i < 3;
            const material = new THREE.SpriteMaterial({
                map: textures[isCore ? 0 : 1],
                color: isCore ? 0xfff3bb : 0xff7b21,
                transparent: true,
                opacity: isCore ? 0.26 : 0.18,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });
            const sprite = new THREE.Sprite(material);
            sprite.userData = {
                phase: i * 0.83,
                side: (i - 4) / 4,
                height: isCore ? 1.8 + i * 0.16 : 1.35 + (i % 4) * 0.28,
                width: isCore ? 0.48 - i * 0.045 : 0.42 + (i % 3) * 0.1,
                baseOpacity: isCore ? 0.2 : 0.14
            };
            sprite.position.set(1.06, -1.2, -0.08 + i * 0.015);
            this.scene.add(sprite);
            this.flameTongues.push(sprite);
        }
    }

    updateFlameTongues(time) {
        this.flameTongues.forEach((sprite) => {
            const data = sprite.userData;
            const pulse = Math.sin(time * 2.1 + data.phase) * 0.08 + this.intensity * 0.12;
            const sway = Math.sin(time * 1.55 + data.phase) * 0.12 + this.pointer.x * 0.24;
            sprite.position.set(
                1.06 + data.side * 0.58 + sway * (1 - Math.abs(data.side) * 0.35),
                -1.05 + pulse * 0.6,
                -0.15 + data.side * 0.03
            );
            sprite.scale.set(
                data.width * (0.9 + pulse),
                data.height * (0.98 + this.intensity * 0.14 + Math.sin(time * 1.2 + data.phase) * 0.035),
                1
            );
            sprite.material.opacity = data.baseOpacity + this.intensity * 0.035 + Math.sin(time * 2.4 + data.phase) * 0.022;
            sprite.material.rotation = Math.sin(time * 1.35 + data.phase) * 0.08 + data.side * 0.06;
        });
    }

    createInnerCore() {
        const geometry = new THREE.ConeGeometry(0.72, 3.9, 56, 8, true);
        const material = new THREE.MeshBasicMaterial({
            color: 0xffb347,
            transparent: true,
            opacity: 0.018,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide
        });
        this.core = new THREE.Mesh(geometry, material);
        this.core.position.set(1.06, -0.84, 0);
        this.core.rotation.z = -0.03;
        this.core.visible = false;
        this.scene.add(this.core);
    }

    createSmokeLayer() {
        const count = window.innerWidth < 620 ? 180 : 280;
        const positions = new Float32Array(count * 3);
        const seeds = new Float32Array(count);
        const sizes = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            const t = Math.random();
            const angle = Math.random() * Math.PI * 2;
            const radius = 0.35 + Math.random() * (0.75 + t * 1.15);
            positions[i * 3] = Math.cos(angle) * radius;
            positions[i * 3 + 1] = -0.45 + t * 4.2;
            positions[i * 3 + 2] = -0.42 + Math.sin(angle) * radius * 0.38;
            seeds[i] = Math.random() * 1000;
            sizes[i] = 28 + Math.random() * 70 + t * 38;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
        geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

        this.smokeUniforms = {
            uTime: { value: 0 },
            uIntensity: { value: this.intensity },
            uPointer: { value: this.pointer },
            uTurbulence: { value: 0.58 },
            uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
        };

        const material = new THREE.ShaderMaterial({
            uniforms: this.smokeUniforms,
            transparent: true,
            depthWrite: false,
            blending: THREE.NormalBlending,
            vertexShader: `
                uniform float uTime;
                uniform float uIntensity;
                uniform vec2 uPointer;
                uniform float uTurbulence;
                uniform float uPixelRatio;
                attribute float aSeed;
                attribute float aSize;
                varying float vAlpha;
                void main() {
                    vec3 p = position;
                    float h = clamp((p.y + 0.45) / 4.2, 0.0, 1.0);
                    p.x += sin(uTime * 0.42 + aSeed + h * 5.0) * (0.2 + h * 0.55) * uTurbulence;
                    p.x += uPointer.x * (0.22 + h * 0.35);
                    p.z += cos(uTime * 0.35 + aSeed * 0.7) * (0.08 + h * 0.18);
                    p.y += sin(uTime * 0.22 + aSeed) * 0.12 + uIntensity * 0.16;
                    p.x += 1.06;
                    p.y -= 0.35;
                    vAlpha = (1.0 - h) * 0.09 + 0.035;
                    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
                    gl_PointSize = aSize * uPixelRatio * (0.62 + h * 0.28) * (1.0 / max(0.85, -mvPosition.z));
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,
            fragmentShader: `
                varying float vAlpha;
                void main() {
                    vec2 uv = gl_PointCoord.xy - 0.5;
                    float d = length(uv);
                    float alpha = smoothstep(0.5, 0.08, d) * vAlpha;
                    vec3 smoke = vec3(0.46, 0.39, 0.31);
                    gl_FragColor = vec4(smoke, alpha);
                }
            `
        });

        this.smokeLayer = new THREE.Points(geometry, material);
        this.scene.add(this.smokeLayer);
    }

    createSplineLines() {
        const colors = [0x1c0c05, 0xffb848, 0xfff0a4, 0x7a1607, 0xd4af37];
        for (let i = 0; i < 9; i++) {
            const material = new THREE.LineBasicMaterial({
                color: colors[i % colors.length],
                transparent: true,
                opacity: i % 3 === 0 ? 0.32 : 0.18,
                blending: i % 3 === 0 ? THREE.NormalBlending : THREE.AdditiveBlending,
                depthWrite: false
            });
            const geometry = new THREE.BufferGeometry();
            const line = new THREE.Line(geometry, material);
            this.scene.add(line);
            this.splineLines.push(line);
            this.splineMeta.push({
                phase: i * 0.72,
                radius: 1.2 + (i % 4) * 0.22,
                height: 2.8 + (i % 3) * 0.74,
                side: i % 2 === 0 ? 1 : -1
            });
        }
    }

    updateSplineLines(time) {
        this.splineLines.forEach((line, index) => {
            const meta = this.splineMeta[index];
            const points = [];
            for (let i = 0; i < 8; i++) {
                const t = i / 7;
                const wave = Math.sin(time * 0.85 + meta.phase + t * Math.PI * 2.4);
                const twist = Math.cos(time * 0.55 + meta.phase + t * Math.PI * 3.1);
                points.push(new THREE.Vector3(
                    1.06 + meta.side * (meta.radius * (1 - t * 0.56)) + wave * 0.16,
                    -2.2 + t * meta.height + Math.sin(time + t * 6.0 + meta.phase) * 0.1,
                    twist * 0.56 + (index - 4) * 0.02
                ));
            }
            const curve = new THREE.CatmullRomCurve3(points);
            line.geometry.dispose();
            line.geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(84));
            line.material.opacity = 0.18 + Math.sin(time * 1.2 + meta.phase) * 0.08 + this.intensity * 0.12;
        });
    }

    createGroundGlow() {
        const geometry = new THREE.RingGeometry(0.55, 2.65, 96);
        const material = new THREE.MeshBasicMaterial({
            color: 0xff6a1f,
            transparent: true,
            opacity: 0.22,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide
        });
        this.ground = new THREE.Mesh(geometry, material);
        this.ground.position.set(1.06, -2.4, -0.25);
        this.ground.rotation.x = Math.PI / 2;
        this.scene.add(this.ground);
    }

    bindEvents() {
        const updatePointer = (event) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
            this.targetPointer.set(x, y);
            this.targetIntensity = 1.08;
        };

        this.canvas.addEventListener('pointermove', updatePointer, { passive: true });
        this.canvas.addEventListener('pointerdown', (event) => {
            updatePointer(event);
            this.boost('');
        }, { passive: true });
        window.addEventListener('resize', () => this.resize(), { passive: true });
    }

    resize() {
        if (!this.enabled) return;
        if (this.mode === 'canvas') { this.resizeCanvasFallback(); return; }
        const width = this.canvas.clientWidth || window.innerWidth;
        const height = this.canvas.clientHeight || window.innerHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height, false);
        this.flameUniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
        if (this.smokeUniforms) this.smokeUniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
        if (this.referenceFlameUniforms) this.referenceFlameUniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
    }

    boost(text = '') {
        if (!this.enabled) return;
        if (this.mode === 'canvas') {
            this.targetIntensity = 1.85;
            this.targetBurst = 1;
            if (text) this.addMessage(text);
            const width = this.canvas.clientWidth || window.innerWidth;
            const height = this.canvas.clientHeight || window.innerHeight;
            const cx = width * (width < 620 ? 0.56 : 0.62);
            const baseY = height * 0.76;
            for (let i = 0; i < 150; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 120 + Math.random() * 340;
                this.canvasSparks.push({ x: cx, y: baseY, vx: Math.cos(angle) * speed, vy: -Math.abs(Math.sin(angle) * speed) - 110, age: 0, life: 0.75 + Math.random() * 0.85, size: 1.6 + Math.random() * 4.8 });
            }
            window.setTimeout(() => {
                this.targetIntensity = 0.96;
                this.targetBurst = 0;
            }, 900);
            return;
        }
        this.targetIntensity = 1.85;
        this.targetBurst = 1;
        this.keyLight.intensity = 56;
        this.addSparkBurst();
        if (text) this.addTrajectoryMessage(text);
        window.setTimeout(() => {
            this.targetIntensity = 0.98;
            this.targetBurst = 0;
            this.keyLight.intensity = 32;
        }, 950);
    }

    addSparkBurst() {
        const count = 260;
        const positions = new Float32Array(count * 3);
        const velocities = [];
        const colors = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            positions[i * 3] = 1.06;
            positions[i * 3 + 1] = -2.0 + Math.random() * 0.42;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 0.18;
            const angle = Math.random() * Math.PI * 2;
            const speed = 1.1 + Math.random() * 3.4;
            velocities.push(new THREE.Vector3(Math.cos(angle) * speed * 0.72, 1.8 + Math.random() * 4.2, Math.sin(angle) * speed * 0.46));
            const c = new THREE.Color(Math.random() > 0.62 ? '#fff6bf' : Math.random() > 0.36 ? '#ffb23b' : '#ff5a17');
            colors[i * 3] = c.r;
            colors[i * 3 + 1] = c.g;
            colors[i * 3 + 2] = c.b;
        }
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        const material = new THREE.PointsMaterial({
            size: 0.072,
            vertexColors: true,
            transparent: true,
            opacity: 0.95,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        const points = new THREE.Points(geometry, material);
        this.scene.add(points);
        this.sparkBursts.push({ points, velocities, age: 0, life: 1.35 });
    }

    updateSparkBursts(delta) {
        this.sparkBursts = this.sparkBursts.filter((burst) => {
            burst.age += delta;
            const arr = burst.points.geometry.attributes.position.array;
            for (let i = 0; i < burst.velocities.length; i++) {
                const v = burst.velocities[i];
                v.y -= delta * 2.4;
                arr[i * 3] += v.x * delta;
                arr[i * 3 + 1] += v.y * delta;
                arr[i * 3 + 2] += v.z * delta;
            }
            burst.points.geometry.attributes.position.needsUpdate = true;
            burst.points.material.opacity = Math.max(0, 1 - burst.age / burst.life);
            if (burst.age < burst.life) return true;
            this.scene.remove(burst.points);
            burst.points.geometry.dispose();
            burst.points.material.dispose();
            return false;
        });
    }

    createMessageTrajectory(index = 0, isHistory = false) {
        const side = index % 2 === 0 ? 1 : -1;
        const spread = 0.24 + (index % 4) * 0.16;
        const lift = isHistory ? 0.42 + index * 0.12 : 0;
        const points = [
            new THREE.Vector3(1.06 + side * 0.16, -2.12 + lift * 0.08, 0.16),
            new THREE.Vector3(1.06 - side * spread, -1.28 + lift, 0.04),
            new THREE.Vector3(1.06 + side * (0.44 + spread * 0.42), -0.2 + lift, -0.1),
            new THREE.Vector3(1.06 - side * (0.72 + spread * 0.38), 0.9 + lift, 0.05),
            new THREE.Vector3(1.06 + side * (0.9 + spread * 0.32), 1.82 + lift, -0.08)
        ];
        return new THREE.CatmullRomCurve3(points);
    }

    addTrajectoryMessage(text) {
        const clean = normalizeText(text);
        if (!clean) return;
        this.messages.unshift(clean);
        this.messages = [...new Set(this.messages)].slice(0, 8);

        const sprite = this.createTextSprite(clean);
        const baseScale = sprite.userData.baseScale;
        sprite.userData = {
            age: 0,
            life: 4.8,
            phase: Math.random() * Math.PI * 2,
            curve: this.createMessageTrajectory(this.textSprites.length),
            isHistory: false,
            baseScale
        };
        this.scene.add(sprite);
        this.textSprites.unshift(sprite);
        this.textSprites = this.textSprites.slice(0, 14);
    }

    addMessage(text) {
        const clean = normalizeText(text);
        if (!clean) return;
        this.messages.unshift(clean);
        this.messages = [...new Set(this.messages)].slice(0, 8);
        if (this.mode === 'canvas') this.setMessages(this.messages);
        else this.addTrajectoryMessage(clean);
    }

    setMessages(messages = []) {
        if (!this.enabled) return;
        if (this.mode === 'canvas') {
            this.messages = [...new Set((messages || []).map(normalizeText).filter(Boolean))].slice(0, 8);
            return;
        }
        this.textSprites.forEach((sprite) => {
            this.scene.remove(sprite);
            sprite.material.map.dispose();
            sprite.material.dispose();
        });
        this.textSprites = [];
        messages.slice(0, 8).forEach((message, index) => {
            const sprite = this.createTextSprite(message);
            const baseScale = sprite.userData.baseScale;
            sprite.userData = {
                age: 1.8 + index * 0.35,
                life: 999,
                phase: index * 0.74,
                radius: 1.78 + (index % 3) * 0.26,
                lift: -0.6 + index * 0.28,
                curve: this.createMessageTrajectory(index, true),
                isHistory: true,
                baseScale
            };
            this.scene.add(sprite);
            this.textSprites.push(sprite);
        });
    }

    createTextSprite(message) {
        const canvas = document.createElement('canvas');
        const metrics = this.getVerticalTextMetrics(message, {
            fontSize: 30,
            rowsPerColumn: 12,
            rowGap: 34,
            columnGap: 38,
            paddingX: 34,
            paddingY: 34
        });
        const width = Math.max(128, metrics.width);
        const height = Math.max(128, metrics.height);
        canvas.width = width * 2;
        canvas.height = height * 2;
        const ctx = canvas.getContext('2d');
        ctx.scale(2, 2);
        ctx.clearRect(0, 0, width, height);
        this.drawVerticalBlessingText(ctx, message, width / 2, height / 2, {
            fontSize: 30,
            rowsPerColumn: 12,
            rowGap: 34,
            columnGap: 38,
            lineWidth: 2.2,
            shadowBlur: 14,
            fillStyle: 'rgba(22, 11, 5, 0.94)',
            strokeStyle: 'rgba(255, 232, 151, 0.64)'
        });
        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        const material = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            opacity: 0.88
        });
        const sprite = new THREE.Sprite(material);
        const worldHeight = Math.min(2.28, 0.72 + metrics.rows * 0.075 + metrics.columns * 0.16);
        const worldWidth = Math.min(1.85, Math.max(0.58, worldHeight * (width / height)));
        sprite.userData.baseScale = { x: worldWidth, y: worldHeight };
        sprite.scale.set(worldWidth, worldHeight, 1);
        return sprite;
    }

    updateTextSprites(time, delta = 0.016) {
        this.textSprites = this.textSprites.filter((sprite, index) => {
            const data = sprite.userData;
            data.age = (data.age || 0) + delta;
            if (data.curve) {
                const rawProgress = data.isHistory ? (0.58 + Math.sin(time * 0.08 + data.phase) * 0.08) : Math.min(1, data.age / data.life);
                const progress = rawProgress < 1 ? 1 - Math.pow(1 - rawProgress, 3) : rawProgress;
                const point = data.curve.getPoint(Math.max(0, Math.min(1, progress)));
                point.x += Math.sin(time * 0.8 + data.phase) * 0.06;
                point.y += Math.sin(time * 1.1 + data.phase) * 0.05;
                sprite.position.copy(point);
                const scale = data.isHistory ? 1 : 0.66 + progress * 0.5;
                const baseScale = data.baseScale || { x: 1.45, y: 0.42 };
                sprite.scale.set(baseScale.x * scale, baseScale.y * scale, 1);
                const fadeIn = Math.min(1, data.age / 0.8);
                const fadeOut = data.isHistory ? 1 : Math.max(0, 1 - Math.max(0, data.age - data.life + 1.2) / 1.2);
                sprite.material.opacity = (0.36 + Math.sin(time * 1.8 + index) * 0.16) * fadeIn * fadeOut;
            } else {
                const angle = time * 0.32 + data.phase;
                const radius = data.radius + Math.sin(time * 0.8 + data.phase) * 0.12;
                sprite.position.set(
                    1.06 + Math.cos(angle) * radius,
                    data.lift + Math.sin(angle * 1.6) * 0.28,
                    Math.sin(angle) * 0.8
                );
                sprite.material.opacity = 0.54 + Math.sin(time * 1.8 + index) * 0.18;
            }
            if (!data.isHistory && data.age > data.life + 1.25) {
                this.scene.remove(sprite);
                if (sprite.material.map) sprite.material.map.dispose();
                sprite.material.dispose();
                return false;
            }
            return true;
        });
    }

    render() {
        if (!this.enabled) return;
        if (this.mode === 'canvas') return;
        const delta = Math.min(this.clock.getDelta(), 0.04);
        const time = this.clock.elapsedTime;
        this.pointer.lerp(this.targetPointer, 0.05);
        this.targetPointer.multiplyScalar(0.985);
        this.intensity += (this.targetIntensity - this.intensity) * 0.045;
        this.targetIntensity += (0.86 - this.targetIntensity) * 0.018;
        this.burst += (this.targetBurst - this.burst) * 0.12;
        this.targetBurst *= 0.985;

        this.flameUniforms.uTime.value = time;
        this.flameUniforms.uIntensity.value = this.intensity;
        this.flameUniforms.uTurbulence.value = 0.72 + this.intensity * 0.36;
        this.flameUniforms.uBurst.value = this.burst;
        if (this.referenceFlameUniforms) {
            this.referenceFlameUniforms.uTime.value = time;
            this.referenceFlameUniforms.uIntensity.value = this.intensity;
            this.referenceFlameUniforms.uBurst.value = this.burst;
        }
        if (this.smokeUniforms) {
            this.smokeUniforms.uTime.value = time;
            this.smokeUniforms.uIntensity.value = this.intensity;
            this.smokeUniforms.uTurbulence.value = 0.46 + this.intensity * 0.18;
        }
        this.flame.rotation.y = Math.sin(time * 0.35) * 0.08 + this.pointer.x * 0.08;
        this.flame.rotation.z = this.pointer.x * 0.05;
        if (this.referencePlate) {
            const platePulse = 1 + Math.sin(time * 2.1) * 0.012 + this.intensity * 0.015;
            this.referencePlate.scale.set(platePulse, platePulse * (1 + Math.sin(time * 1.4) * 0.008), 1);
            if (this.referenceUniforms) {
                this.referenceUniforms.uTime.value = time;
                this.referenceUniforms.uBurst.value = this.burst;
                this.referenceUniforms.uOpacity.value = 0.18 + this.intensity * 0.08 + this.burst * 0.12 + Math.sin(time * 2.4) * 0.014;
            }
        }
        this.core.scale.set(0.88 + this.intensity * 0.18, 0.92 + this.intensity * 0.18, 0.88 + this.intensity * 0.18);
        this.core.material.opacity = 0.08 + this.intensity * 0.08;
        this.ground.scale.setScalar(0.84 + this.intensity * 0.22 + Math.sin(time * 2.0) * 0.04);
        this.ground.material.opacity = 0.08 + this.intensity * 0.13;
        this.keyLight.intensity += ((28 + this.intensity * 20) - this.keyLight.intensity) * 0.08;

        this.updateFlameTongues(time);
        this.updateSplineLines(time);
        this.updateTextSprites(time, delta);
        this.updateSparkBursts(delta);
        this.renderer.render(this.scene, this.camera);
    }

    dispose() {
        if (this.canvasAnimation) cancelAnimationFrame(this.canvasAnimation);
        if (this.renderer) {
            this.renderer.setAnimationLoop(null);
            this.renderer.dispose();
        }
    }
}

class DanmuEngine {
    constructor() {
        this.container = $('danmuContainer');
        this.countEl = $('participantCount');
        this.tracksCount = 3;
        this.tracksDOM = [];
        this.tracksReady = Array(this.tracksCount).fill(true);
        this.msgQueue = [];
        this.historyPool = [];
        this.totalCount = 0;
        this.flyDuration = prefersReducedMotion ? 1 : 8200;
        this.idleTimeout = 7000;
        this.idleTimer = null;
        this.enableHorizontalDanmu = false;

        if (!this.enableHorizontalDanmu) {
            if (this.container) this.container.innerHTML = '';
            return;
        }
        this.initTracks();
        this.startIdleLoop();
        this.startRedBroadcast();
        window.setInterval(() => this.processQueue(), 220);
    }

    initTracks() {
        this.container.innerHTML = '';
        for (let i = 0; i < this.tracksCount; i++) {
            const track = document.createElement('div');
            track.className = 'danmu-track';
            this.container.appendChild(track);
            this.tracksDOM.push(track);
        }
    }

    setTotalCount(value) {
        const safeValue = Number.isFinite(Number(value)) ? Number(value) : 0;
        this.totalCount = Math.max(0, safeValue);
        if (this.countEl) this.countEl.textContent = String(this.totalCount);
    }

    addToHistory(text) {
        if (!text) return;
        this.historyPool.unshift(text);
        this.historyPool = [...new Set(this.historyPool)].slice(0, 50);
    }

    shoot(text, isRedBroadcast = false) {
        if (!this.enableHorizontalDanmu) return;
        const cleanText = normalizeText(String(text || ''));
        if (!cleanText && !isRedBroadcast) return;
        if (!isRedBroadcast) this.resetIdleTimer();
        this.msgQueue.push({ text: isRedBroadcast ? text : cleanText, isRedBroadcast });
        this.processQueue();
    }

    processQueue() {
        if (this.msgQueue.length === 0) return;
        const freeTrackIndices = this.tracksReady
            .map((ready, index) => ready ? index : -1)
            .filter((index) => index !== -1);
        if (freeTrackIndices.length === 0) return;

        const trackIndex = freeTrackIndices[Math.floor(Math.random() * freeTrackIndices.length)];
        const msg = this.msgQueue.shift();
        this.fireBullet(msg.text, msg.isRedBroadcast, trackIndex);
        if (this.msgQueue.length > 0) this.processQueue();
    }

    fireBullet(text, isRedBroadcast, trackIndex) {
        this.tracksReady[trackIndex] = false;
        const danmu = document.createElement('span');
        danmu.className = isRedBroadcast ? 'danmu-item red-broadcast' : 'danmu-item';
        danmu.textContent = text;
        this.tracksDOM[trackIndex].appendChild(danmu);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                const danmuWidth = danmu.offsetWidth || 120;
                const distance = window.innerWidth + danmuWidth + 56;
                const speed = distance / this.flyDuration;
                const safeSpace = danmuWidth + 100;
                const cdTime = this.flyDuration === 1 ? 1 : safeSpace / speed;
                danmu.style.transitionDuration = `${this.flyDuration}ms`;
                danmu.style.transform = `translateX(-${distance}px)`;
                window.setTimeout(() => {
                    this.tracksReady[trackIndex] = true;
                }, cdTime);
            });
        });

        window.setTimeout(() => danmu.remove(), this.flyDuration + 80);
    }

    startIdleLoop() {
        const loop = () => {
            if (this.historyPool.length > 0) {
                const randomIndex = Math.floor(Math.random() * this.historyPool.length);
                this.shoot(this.historyPool[randomIndex]);
            }
            const nextDelay = Math.random() * 2200 + 3600;
            this.idleTimer = window.setTimeout(loop, nextDelay);
        };
        this.idleTimer = window.setTimeout(loop, this.idleTimeout);
    }

    resetIdleTimer() {
        if (this.idleTimer) window.clearTimeout(this.idleTimer);
        this.startIdleLoop();
    }

    startRedBroadcast() {
        window.setInterval(() => {
            this.shoot(`目前已有 ${this.totalCount} 人點燃`, true);
        }, 30000);
    }
}

class WebSocketManager {
    constructor({ onStatusChange, onInitData, onNewFire }) {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        this.serverUrl = `${protocol}//${window.location.host}`;
        this.socket = null;
        this.reconnectInterval = 2000;
        this.maxReconnectAttempts = 50;
        this.reconnectCount = 0;
        this.heartbeatTimer = null;
        this.heartbeatInterval = 15000;
        this.isReconnecting = false;
        this.onStatusChange = onStatusChange;
        this.onInitData = onInitData;
        this.onNewFire = onNewFire;
        this.connect();
    }

    connect() {
        try {
            if (this.onStatusChange) this.onStatusChange('reconnecting');
            this.socket = new WebSocket(this.serverUrl);

            this.socket.onopen = () => {
                this.reconnectCount = 0;
                this.isReconnecting = false;
                if (this.onStatusChange) this.onStatusChange('connected');
                this.startHeartbeat();
            };

            this.socket.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    if (data.type === 'init_data' && this.onInitData) this.onInitData(data);
                    if (data.type === 'new_fire' && this.onNewFire) this.onNewFire(data);
                } catch (error) {
                    console.error('[WebSocket] 数据解析失败', error);
                }
            };

            this.socket.onclose = () => {
                this.stopHeartbeat();
                if (this.onStatusChange) this.onStatusChange('reconnecting');
                this.triggerReconnect();
            };

            this.socket.onerror = () => {
                if (this.onStatusChange) this.onStatusChange('disconnected');
                if (this.socket) this.socket.close();
            };
        } catch (error) {
            console.error('[WebSocket] 初始化失败', error);
            if (this.onStatusChange) this.onStatusChange('disconnected');
            this.triggerReconnect();
        }
    }

    triggerReconnect() {
        if (this.isReconnecting || this.reconnectCount >= this.maxReconnectAttempts) {
            if (this.reconnectCount >= this.maxReconnectAttempts && this.onStatusChange) this.onStatusChange('disconnected');
            return;
        }
        this.isReconnecting = true;
        this.reconnectCount += 1;
        window.setTimeout(() => {
            this.isReconnecting = false;
            this.connect();
        }, this.reconnectInterval);
    }

    startHeartbeat() {
        this.stopHeartbeat();
        this.heartbeatTimer = window.setInterval(() => {
            if (this.socket && this.socket.readyState === WebSocket.OPEN) {
                this.socket.send(JSON.stringify({ type: 'ping' }));
            }
        }, this.heartbeatInterval);
    }

    stopHeartbeat() {
        if (this.heartbeatTimer) window.clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = null;
    }

    sendFire(text) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify({ type: 'new_fire', text, timestamp: Date.now() }));
            return true;
        }
        return false;
    }
}

function initApp() {
    let threeFlame = new ThreeFlameStage({ canvas: $('flameCanvas'), fallback: $('flameFallback') });
    const getFlameStage = () => threeFlame;
    const danmuEngine = new DanmuEngine();
    window.threeFlameStage = threeFlame;
    window.danmuEngineInstance = danmuEngine;

    const tryLoadThree = function() {
        if (THREE) return;
        try {
            const dynamicImport = new Function('specifier', 'return import(specifier)');
            dynamicImport('/vendor/three/three.module.js').then(function(mod) {
                THREE = mod;
                window.THREE = mod;
                if (window.threeFlameStage && window.threeFlameStage.mode === 'canvas') {
                    const previousMessages = window.threeFlameStage.messages || [];
                    if (window.threeFlameStage.dispose) window.threeFlameStage.dispose();
                    const upgraded = new ThreeFlameStage({ canvas: $('flameCanvas'), fallback: $('flameFallback') });
                    upgraded.setMessages(previousMessages);
                    threeFlame = upgraded;
                    window.threeFlameStage = threeFlame;
                }
            }).catch(function(error) {
                console.info('[Three.js] 使用 Canvas fallback 动态火焰', error);
            });
        } catch (error) {
            console.info('[Three.js] 使用 Canvas fallback 动态火焰', error);
        }
    };
    tryLoadThree();

    const form = $('blessForm');
    const sendBtn = $('sendBtn');
    const blessInput = $('blessInput');
    const connectionStatus = $('connectionStatus');
    const statusText = connectionStatus ? connectionStatus.querySelector('.status-text') : null;
    const inputHint = $('inputHint');

    document.body.addEventListener('touchmove', (event) => {
        if (event.target !== blessInput && event.target !== $('flameCanvas')) event.preventDefault();
    }, { passive: false });

    blessInput.addEventListener('blur', () => {
        setTimeout(() => window.scrollTo(0, 0), 100);
    });

    let isComposingBlessing = false;
    const normalizeBlessInput = () => {
        const cleanText = normalizeText(blessInput.value);
        if (blessInput.value !== cleanText) blessInput.value = cleanText;
    };

    blessInput.addEventListener('compositionstart', () => {
        isComposingBlessing = true;
    });

    blessInput.addEventListener('compositionend', () => {
        isComposingBlessing = false;
        normalizeBlessInput();
    });

    blessInput.addEventListener('input', () => {
        if (!isComposingBlessing) normalizeBlessInput();
    });

    blessInput.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter') return;
        event.preventDefault();
        form.requestSubmit();
    });

    const showToast = (message, duration = 1800) => {
        const oldToast = document.querySelector('.toast-container');
        if (oldToast) oldToast.remove();
        const toast = document.createElement('div');
        toast.className = 'toast-container';
        toast.textContent = message;
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        window.setTimeout(() => {
            toast.classList.remove('show');
            window.setTimeout(() => toast.remove(), 240);
        }, duration);
    };

    const setStatus = (status) => {
        if (connectionStatus) connectionStatus.classList.remove('is-connected', 'is-reconnecting', 'is-disconnected');
        if (connectionStatus) connectionStatus.classList.add(`is-${status}`);
        if (!statusText) return;
        statusText.textContent = {
            connected: '已連接展場',
            reconnecting: '重連展場中',
            disconnected: '展場離線'
        }[status] || '連接展場中';
    };

    const wsManager = new WebSocketManager({
        onStatusChange: setStatus,
        onInitData: (data) => {
            danmuEngine.setTotalCount(data.totalCount);
            if (Array.isArray(data.history)) {
                data.history.forEach((item) => {
                    danmuEngine.addToHistory(item);
                });
                getFlameStage().setMessages(data.history.slice(0, 8));
            }
        },
        onNewFire: (data) => {
            if (!data.text) return;
            danmuEngine.shoot(data.text);
            danmuEngine.addToHistory(data.text);
            getFlameStage().boost(data.text);
            if (data.totalCount !== undefined) danmuEngine.setTotalCount(data.totalCount);
        }
    });

    let isCoolingDown = false;
    const cooldownSeconds = 3;

    const startCooldown = () => {
        isCoolingDown = true;
        sendBtn.disabled = true;
        let remain = cooldownSeconds;
        sendBtn.textContent = `已點燃 ${remain}`;
        const timer = window.setInterval(() => {
            remain -= 1;
            if (remain <= 0) {
                window.clearInterval(timer);
                isCoolingDown = false;
                sendBtn.disabled = false;
                sendBtn.textContent = '點燃';
            } else {
                sendBtn.textContent = `已點燃 ${remain}`;
            }
        }, 1000);
    };

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (isCoolingDown) return;

        const text = normalizeText(blessInput.value);
        if (!text) {
            showToast('請先寫下一句祝福');
            blessInput.focus();
            return;
        }
        if (text.length > MAX_BLESSING_LENGTH) {
            showToast('祝福語最多 40 個字');
            return;
        }

        danmuEngine.shoot(text);
        danmuEngine.addToHistory(text);
        getFlameStage().boost(text);
        if (!localStorage.getItem('has_participated')) {
            danmuEngine.setTotalCount(danmuEngine.totalCount + 1);
            localStorage.setItem('has_participated', 'true');
        }

        const sent = wsManager.sendFire(text);
        if (sent) {
            inputHint.textContent = '已送入火焰：文字正沿樣條軌跡升起。';
        } else {
            inputHint.textContent = '本地 Three.js 火焰已響應；展場連接恢復後可繼續發送。';
            showToast('展場暫未連接，本機已點燃');
        }

        if (navigator.vibrate) navigator.vibrate(10);
        blessInput.value = '';
        blessInput.blur();
        startCooldown();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp, { once: true });
} else {
    initApp();
}
