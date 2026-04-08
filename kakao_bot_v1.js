const scriptName = "clyb";

/**
 * (string) room
 * (string) sender
 * (boolean) isGroupChat
 * (void) replier.reply(message)
 * (boolean) replier.reply(room, message, hideErrorToast = false) // 전송 성공시 true, 실패시 false 반환
 * (string) imageDB.getProfileBase64()
 * (string) packageName
 */

function numberFormat(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// 상수 정의
const API_URLS = {
  UPBIT_ALL: "https://api.upbit.com/v1/ticker/all?quote_currencies=KRW",
  UPBIT_TICKER: "https://api.upbit.com/v1/ticker?markets=",
  BITHUMB_TICKER: "https://api.bithumb.com/public/ticker/",
  BINANCE_BTC: "https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT",
  BINANCE_ETH: "https://api.binance.com/api/v3/ticker/price?symbol=ETHUSDT",
  BINANCE_LONGSHORT: "https://fapi.binance.com/futures/data/globalLongShortAccountRatio?symbol=BTCUSDT&period=1h&limit=1",
  GATEIO_ATOLO: "https://api.gateio.ws/api/v4/spot/tickers?currency_pair=ATOLO_USDT",
  NAVER_EXCHANGE: "https://m.search.naver.com/p/csearch/content/qapirender.nhn?key=calculator&pkid=141&q=%ED%99%98%EC%9C%A8&where=m&u1=keb&u6=standardUnit&u7=0&u3=USD&u4=KRW&u8=down&u2=1",
  WEATHER: "https://wttr.in/Seoul?format=%C+%t",
  COINGECKO_GLOBAL: "https://api.coingecko.com/api/v3/global",
  ALTERNATIVE_FNG: "https://api.alternative.me/fng/?limit=1",
  YAHOO_NASDAQ: "https://query1.finance.yahoo.com/v8/finance/chart/^IXIC?region=US&lang=en-US",
  YAHOO_STOCK: "https://query1.finance.yahoo.com/v8/finance/chart/",
  YAHOO_KR: "?region=KR&lang=ko-KR",
  COINNESS_BREAKING: "https://api.coinness.com/feed/v1/breaking-news",
  COINNESS_ISSUE: "https://api.coinness.com/feed/v1/issue?limit=5",
  NAVER_INDEX: "https://finance.naver.com/marketindex/"
};

const rollet = [ '기회는 준비된 자에게 옵니다.',
  '기대하지 않은 순간에 행운이 찾아옵니다.',
  '웃음이 복을 부릅니다.',
  '오늘의 선택이 미래를 만듭니다.',
  '지금이 바로 그 순간입니다.',
  '행동이 말보다 큰 힘을 가집니다.',
  '좋은 인연이 생길 것입니다.',
  '작은 성취가 큰 성공으로 이어집니다.',
  '당신은 모든 것을 이룰 수 있습니다.',
  '행운이 곧 찾아옵니다.',
  '새로운 기회가 다가옵니다.',
  '좋은 소식이 곧 들릴 것입니다.',
  '모든 일이 잘 풀릴 것입니다.',
  '뜻밖의 선물이 기다리고 있습니다.',
  '당신의 노력이 빛을 발할 것입니다.',
  '사랑이 곧 찾아옵니다.',
  '긍정적인 변화가 있을 것입니다.',
  '꿈이 이루어질 것입니다.',
  '작은 변화가 큰 기적을 만듭니다.',
  '즐거운 일이 생길 것입니다.',
  '행복한 하루가 될 것입니다.',
  '당신은 특별한 사람입니다.',
  '오늘은 당신의 날입니다.',
  '노력은 결코 배신하지 않습니다.',
  '긍정적인 마음이 당신을 이끌 것입니다.',
  '지금 시작해도 늦지 않았습니다.',
  '새로운 도전이 성공을 가져올 것입니다.',
  '행복은 당신 곁에 있습니다.',
  '한 걸음씩 나아가면 목표에 도달합니다.',
  '믿음이 당신을 성장시킵니다.',
  '마음속 평화를 찾을 수 있습니다.',
  '오늘의 작은 결정이 큰 변화를 만듭니다.',
  '지혜는 경험에서 나옵니다.',
  '당신의 가능성은 무한합니다.',
  '멋진 일이 곧 펼쳐집니다.', '극락', '떡상', 
  '오늘은 롱', '오늘은 숏', '용의 기운', '자중하라', '뭐든 잘된다.',
  '오늘은 한방', '서쪽의 귀인이', '동쪽의 귀인이',
  "새로운 인연이 당신을 기다립니다.",
  "기쁨이 당신의 하루를 가득 채울 것입니다.",
  "작은 친절이 큰 기쁨을 가져옵니다.",
  "오늘의 기회는 내일의 성공을 만듭니다.",
  "당신의 긍정적인 에너지가 모두를 밝힙니다.",
  "성공은 멀리 있지 않습니다.",
  "끈기가 당신을 승리로 이끌 것입니다.",
  "용기가 큰 변화를 가져옵니다.",
  "당신은 강한 사람입니다.",
  "웃음이 가득한 하루가 될 것입니다.",
  "사랑과 행복이 곧 당신을 찾을 것입니다.",
  "새로운 시작이 다가오고 있습니다.",
  "작은 도전이 큰 성장을 가져올 것입니다.",
  "당신의 꿈이 곧 현실이 될 것입니다.",
  "순간을 소중히 하세요, 그 순간이 모든 것을 바꿀 수 있습니다.",
  "당신의 열정이 사람들에게 영감을 줍니다.",
  "고요한 마음이 답을 찾습니다.",
  "모든 일이 자연스럽게 풀릴 것입니다.",
  "당신의 결단력이 성공을 가져옵니다.",
  "당신은 더 큰 일을 해낼 것입니다.",
  "시간이 당신 편입니다.",
  "오늘의 선택이 내일을 만듭니다.",
  "변화를 두려워하지 마세요.",
  "새로운 모험이 기다리고 있습니다.",
  "지금 시작하면 반드시 성공할 것입니다.",
  "작은 예방이 큰 문제를 막습니다.",
  "미리 준비하는 자가 더 큰 안전을 누립니다.",
  "위험은 예방으로 사라집니다.",
  "미리 하는 관심이 당신을 보호합니다.",
  "예방은 최고의 치료입니다.",
  "작은 주의가 큰 불행을 막습니다.",
  "오늘의 예방이 내일의 안전을 보장합니다.",
  "안전은 습관에서 시작됩니다.",
  "미리 대비하면 걱정할 일이 없습니다.",
  "건강을 지키는 첫 걸음은 예방입니다.",
  "사소한 주의가 큰 재앙을 막습니다.",
  "예방은 후회보다 빠릅니다.",
  "작은 준비가 큰 위험을 피하게 합니다.",
  "예방은 미래를 위한 선물입니다.",
  "안전을 지키는 가장 좋은 방법은 예방입니다.",
  "조금 더 신경 쓰는 것이 큰 차이를 만듭니다.",
  "정기적인 점검이 당신을 보호합니다.",
  "항상 미리 준비하는 것이 더 현명합니다.",
"지혜로운 새는 먹이를 신중히 고르듯, 신중한 투자는 손실을 막아줄 거예요.",
"고요한 물결 아래 큰 물고기가 숨어있듯, 숨겨진 투자 기회를 발견할 수 있어요.",
"여러 개의 화살이 한 개의 화살보다 강하듯, 분산 투자는 위험을 줄여줄 거예요.",
"천 리 길도 한 걸음부터 시작되듯, 작은 투자 습관이 큰 자산을 만들 거예요.",
"때로는 멈춤이 다음 도약을 위한 준비가 되듯, 관망하는 것도 투자 전략이에요.",
"오래된 항아리 속 보물처럼, 장기 투자는 시간을 담아 가치를 더할 거예요.",
"밝은 달이 길을 비추듯, 긍정적인 마음은 투자 성공의 길을 열어줄 거예요.",
"신중한 저울처럼, 위험과 수익의 균형을 맞추는 것이 중요해요.",
"숲 속의 길처럼, 투자는 예측 불가능하지만, 꾸준함이 답을 찾아줄 거예요.",
"흐르는 강물처럼, 변화에 유연하게 대처하는 투자자가 성공할 거예요.",
"굳건한 바위처럼, 흔들리지 않는 믿음이 투자 결실을 맺게 할 거예요.",
"잘 벼려진 칼날처럼, 날카로운 분석력이 현명한 투자를 이끌 거예요.",
"밤하늘의 별처럼, 무수히 많은 투자 기회 속에서 당신의 별을 찾으세요.",
"정성껏 가꾼 밭처럼, 노력하는 만큼 투자는 풍성한 수확을 안겨줄 거예요.",
"나침반처럼, 투자 목표를 명확히 설정하면 길을 잃지 않을 거예요.",
"조용한 바람이 풍선을 움직이듯, 작은 정보가 큰 변화를 가져올 수 있어요.",
"함께 걷는 길은 멀리 갈 수 있듯, 투자 동료와의 정보 교환은 도움이 될 거예요.",
"황금빛 햇살처럼, 투자의 긍정적인 에너지가 당신에게 행운을 가져다줄 거예요.",
"서두르지 않는 발걸음이 결국 목적지에 도착하듯, 인내심 있는 투자가 성공할 거예요.",
"튼튼한 다리처럼, 안정적인 투자는 미래를 든든하게 지탱해 줄 거예요.",
"아름다운 꽃밭처럼, 다양한 투자 포트폴리오는 아름다운 결실을 맺을 거예요.",
"깊은 샘물처럼, 꾸준한 학습은 투자 지혜를 샘솟게 할 거예요.",
"현명한 농부처럼, 때를 알고 투자하는 것이 중요해요.",
"조각칼로 다듬듯, 투자를 꾸준히 관리하면 가치가 빛날 거예요.",
"등대처럼, 정확한 정보는 투자 방향을 제시해 줄 거예요.",
"그물처럼, 넓게 펼친 투자는 위험을 분산시켜 줄 거예요.",
"맛있는 열매처럼, 투자의 달콤한 결실을 맛보게 될 거예요.",
"든든한 울타리처럼, 투자 원칙을 지키는 것이 중요해요.",
"지혜로운 스승처럼, 전문가의 조언을 참고하는 것이 도움이 될 거예요.",
"탐험가의 지도처럼, 투자 분석 도구는 길을 안내해 줄 거예요.",
"솟아나는 샘물처럼, 새로운 아이디어가 투자 기회를 만들어낼 수 있어요.",
"맑은 거울처럼, 자신의 투자 성향을 정확히 파악해야 해요.",
"튼튼한 기둥처럼, 장기적인 관점이 안정적인 투자를 가능하게 해요.",
"조용한 숲 속처럼, 복잡한 시장 상황 속에서도 평정심을 유지하세요.",
"숙련된 장인처럼, 능숙한 투자 기술은 성공을 가져다줄 거예요.",
"따뜻한 햇볕처럼, 긍정적인 전망이 투자 성과를 높여줄 거예요.",
"흐르는 시냇물처럼, 작은 이익도 꾸준히 모으면 큰 자산이 될 거예요.",
"굳건한 성처럼, 위기에 흔들리지 않는 투자 전략이 필요해요.",
"현명한 여행자처럼, 투자 전에 충분한 정보를 수집하세요.",
"잘 짜인 그물처럼, 체계적인 투자 계획이 중요해요.",
"값진 보석처럼, 숨겨진 가치에 투자하는 안목을 키우세요.",
"믿음직한 동반자처럼, 장기 투자는 든든한 자산이 되어줄 거예요.",
"푸른 초원처럼, 넓은 시야로 투자 기회를 바라보세요.",
"힘찬 날갯짓처럼, 과감한 투자가 큰 성장을 가져올 수 있어요.",
"조용한 밤하늘의 별처럼, 빛나는 아이디어가 투자를 성공으로 이끌 거예요.",
"풍요로운 가을 들판처럼, 투자의 결실을 풍성하게 맺을 거예요.",
"굽이치는 강물처럼, 시장의 변화에 유연하게 대응하세요.",
"굳건한 나무처럼, 시간이 지날수록 가치가 더해지는 투자를 하세요.",
  "분산 투자, 리스크 관리의 첫 걸음입니다.",
  "코인은 마라톤, 단거리 경주가 아닙니다.",
  "욕심은 손해를 부르는 법입니다.",
  "시장은 항상 변동성이 있습니다, 준비가 필요합니다.",
  "오래된 격언, '매수는 천천히, 매도는 신중하게.'",
  "시장을 예측하는 것보다 대응하는 것이 중요합니다.",
  "떨어질 때 사서, 오를 때 파는 것이 핵심입니다.",
  "한 번의 실패가 당신을 좌절하게 두지 마세요.",
  "감정이 아닌 분석으로 투자하세요.",
  "장기적인 관점이 성공을 만듭니다.",
  "차트를 믿지 말고, 기업의 가치를 보세요.",
  "소문에 사서, 뉴스에 파는 건 위험합니다.",
  "미래를 준비하는 자가 투자에서 승리합니다.",
  "무리한 투자는 실패를 부릅니다.",
  "확신이 없다면, 관망이 때로는 현명합니다.",
  "시장은 당신의 인내심을 시험할 것입니다.",
  "투자는 냉정해야지, 흥분해서는 안 됩니다.",
  "기회는 준비된 사람에게만 옵니다.",
  "패닉에 팔지 말고, 기회로 삼으세요.",
  "잃지 않는 것이 이기는 첫걸음입니다.",
  "코인 시장은 변동성이 큽니다, 신중하게 접근하세요.",
  "투자는 분석, 도박은 감정입니다.",
  "단기 변동에 휘둘리지 말고 장기적 관점을 가지세요.",
  "모든 것을 걸지 말고, 항상 분산 투자하세요.",
  "FOMO(기회를 놓칠까 두려워하는 마음)는 위험합니다.",
  "항상 '잃을 수 있는 만큼'만 투자하세요.",
  "한 순간의 상승이 영원하지 않음을 기억하세요.",
  "코인은 잠재력도 크지만, 리스크도 큽니다.",
  "시장이 좋을 때도 나쁠 때도 침착함을 유지하세요.",
  "언제나 철저한 리서치 후에 투자하세요.",
  "지나친 탐욕이 손실을 부를 수 있습니다.",
  "항상 손절선을 정해두세요.",
  "가격이 오를 때는 계획을, 내릴 때는 인내를.",
  "항상 디지털 자산의 보안을 신경 쓰세요.",
  "단기 수익에 집착하지 말고, 긴 호흡을 가지세요.",
  "시장 변동은 피할 수 없으니, 대응할 준비를 하세요.",
  "한 번의 실수로 모든 것을 잃을 수 있습니다.",
  "무작정 쫓아가기보다, 타이밍을 기다리세요.",
  "코인 투자, 배움이 없으면 도박에 가깝습니다.",
  "지금장이 기회일 수 있지만, 무리한 베팅은 피하세요.",
  "감정은 버리고, 냉철하게 판단하세요.",
  "시장에 휘둘리지 말고, 자신의 계획을 지키세요.",
  "하루에도 수십 번 변동, 인내가 필요합니다.",
  "빠른 결정은 좋지만, 서두르지 마세요.",
  "손절매는 두려워하지 말고, 계획대로 진행하세요.",
  "작은 이익도 모이면 큰 수익이 됩니다.",
  "너무 많은 트레이딩은 오히려 손실을 부를 수 있습니다.",
  "단타의 성공은 꾸준한 분석에서 시작됩니다.",
  "작은 신호도 놓치지 마세요.",
  "수익은 쌓이지만, 리스크도 쌓입니다.",
  "때로는 기다림이 최고의 전략입니다.",
  "계획 없이 뛰어들면 패배합니다.",
  "트렌드를 따라가되, 남들보다 한 발 앞서야 합니다.",
  "항상 목표를 세우고 그 목표에 집중하세요.",
  "시장은 언제나 당신을 시험할 것입니다.",
  "탐욕을 억제하고, 냉정하게 대응하세요.",
  "단기 성공에 취하지 마세요, 실패는 순식간입니다.",
  "시장은 기회지만, 함정도 가득합니다.",
  "성공의 비결은 꾸준한 학습과 차분한 대응입니다.",
  "언제나 퇴장할 준비가 되어 있어야 합니다.",
  "오늘의 작은 노력이 내일의 큰 성과로 이어진다.",
"당신의 마음속에 숨겨진 힘이 곧 세상을 변화시킬 것이다.",
"가까운 미래에 뜻밖의 기회가 찾아올 것이다.",
"지금은 침묵이 필요하지만 곧 당신의 목소리가 울려 퍼질 것이다.",
"어려운 길이지만 그 끝엔 특별한 보상이 기다리고 있다.",
"오늘의 선택이 내일의 행복을 결정한다.",
"어려운 상황에서 당신의 용기가 빛을 발할 것이다.",
"사랑은 가장 간단한 것에서 시작된다.",
"잠시 멈추어도 괜찮다. 중요한 것은 다시 일어나는 것이다.",
"당신의 열정이 세상에 큰 영향을 미칠 것이다.",
"마음을 열면 새로운 기회가 보일 것이다.",
"작은 성취도 큰 의미를 갖는다.",
"주변 사람들과의 조화가 당신의 미래를 밝게 만든다.",
"내일은 오늘보다 더 좋은 날이 될 것이다.",
"지나친 걱정은 오늘의 행복을 빼앗을 뿐이다.",
"이 순간의 고통은 곧 멋진 성장을 위한 밑거름이 된다.",
"자신감을 가지면, 세상은 당신의 손안에 있다.",
"중요한 변화는 언제나 갑작스럽게 찾아온다.",
"지금의 인내가 당신을 더 강하게 만들 것이다.",
"길을 잃어도, 결국 자신만의 길을 찾게 될 것이다.",
"새로운 사람들과의 만남이 큰 전환점을 이룰 것이다.",
"가까운 이들에게 따뜻한 마음을 전하는 것이 중요하다.",
"지혜는 경험에서 비롯된다.",
"운명은 준비된 사람에게 미소를 지을 것이다.",
"사랑은 언제나 자신을 돌아보게 만든다.",
"당신의 친절은 곧 돌아와 당신을 행복하게 할 것이다.",
"무엇보다 중요한 것은 당신의 마음의 평화이다.",
"어려운 결정을 내릴 때, 마음의 소리를 듣는 것이 중요하다.",
"이번 주는 예상치 못한 기회가 다가올 것이다.",
"당신의 미래는 이미 준비되어 있다. 다가올 기회를 놓치지 마라.",
"당신의 인내가 큰 성공으로 이어질 것이다.",
"과거의 실수는 미래의 지혜로 변할 것이다.",
"행복은 자신을 이해하고 받아들이는 것에서 시작된다.",
"어디에서든 당신은 그 자리에 있어야 할 이유가 있다.",
"가장 어두운 시간에 당신의 진정한 힘이 나타난다.",
"당신의 긍정적인 에너지가 주변 사람들에게 영향을 미친다.",
"사소한 것들이 결국 큰 변화를 일으킨다.",
"내일의 자신에게 믿음을 가지면 오늘을 더 잘 살 수 있다.",
"결정적인 순간에 당신은 늘 정확한 선택을 할 것이다.",
"끊임없는 도전이 결국 큰 기회로 다가온다.",
"우리가 찾고 있는 답은 이미 내 안에 있다.",
"새로운 시작은 항상 두려움과 함께 온다, 그러나 그것이 성장이다.",
"자신을 믿으면 세상도 당신을 믿게 될 것이다.",
"작은 변화가 큰 결과를 만든다.",
"어려운 결정을 내린 후, 그 선택이 당신을 성장시킨다.",
"다른 사람들의 기대보다는 자신의 마음을 따르라.",
"결과보다는 과정을 즐기는 것이 진정한 행복이다.",
"불안감은 당신이 성장하고 있다는 신호이다.",
"당신의 길은 당신이 만든다. 두려워하지 말라.",
"모든 일은 때가 되면 해결된다.",
"자신이 가진 것을 소중히 여기면, 더 많은 기회가 찾아온다.",
"세상의 모든 것이 연결되어 있다는 사실을 기억하라.",
"당신의 성실함은 결국 큰 결실을 맺을 것이다.",
"자신의 진심을 전하면, 그 사람도 당신의 진심을 느낄 것이다.",
"당신의 꿈은 당신이 믿을 때 현실이 된다.",
"삶은 선택의 연속이다. 그리고 그 선택들이 당신을 만들 것이다.",
"모든 일은 그 자체로 의미가 있다. 그 의미를 찾아보라.",
"진정한 용기는 고난 속에서도 희망을 놓지 않는 것이다.",
"하루하루의 작은 발걸음이 큰 변화로 이어진다.",
"당신의 열정이 당신을 더 강하게 만든다.",
"내일의 당신은 오늘의 결정을 기억할 것이다."
];

const mupho = [
  "오늘은 롱",
  "오늘은 숏",
  "오늘은 오름 숏",
  "오늘은 약보합 하락장세",
  "오늘은 약보합 상승장세",
  "오늘은 떡락장",
  "오늘은 내림 롱",
  "오늘은 횡보"
];

const mukmenu = [
  "비빔밥",
  "김치찌개",
  "된장찌개",
  "불고기",
  "갈비찜",
  "제육볶음",
  "닭갈비",
  "오징어볶음",
  "해물파전",
  "떡볶이",
  "잡채",
  "우동",
  "스파게티",
  "카레라이스",
  "샌드위치",
  "퀘사디아",
  "토스트",
  "파스타",
  "볶음밥",
  "유부초밥",
  "초밥",
  "생선구이",
  "치킨너겟",
  "핫윙",
  "버거",
  "핫도그",
  "피자",
  "리조또",
  "나초",
  "떡국",
  "칼국수",
  "짬뽕",
  "볶음면",
  "쌀국수",
  "바지락칼국수",
  "수제비",
  "계란찜",
  "오므라이스",
  "순두부찌개",
  "고등어조림",
  "동태찌개",
  "소불고기",
  "매운탕",
  "회덮밥",
  "생선회",
  "튀김",
  "감자탕",
  "뼈해장국",
  "김밥",
  "닭개장",
  "연어구이",
  "소세지구이",
  "미트볼",
  "파전",
  "차돌박이",
  "사시미",
  "그라탕",
  "치킨 샐러드",
  "훈제 연어",
  "그릴드 치킨",
  "코울슬로",
  "렌틸콩 샐러드",
  "오이소박이",
  "채소 스프",
  "바나나 스무디",
  "과일 샐러드",
  "감자 샐러드",
  "카프레제 샐러드",
  "브로콜리 샐러드",
  "퀴노아 샐러드",
  "크림파스타",
  "리얼 멕시칸 타코",
  "커리 우동",
  "짜장면",
  "짬뽕밥",
  "갈비탕",
  "차돌박이 찌개",
  "자장면",
  "동치미 국수",
  "아귀찜",
  "양념치킨",
  "쌈밥",
  "카레 우동",
  "고추장 찌개",
  "샤브샤브",
  "회국수",
  "쇠고기 미역국",
  "버섯 리조또",
  "훈제 닭고기 샐러드",
  "퀘사디아",
  "바베큐 립",
  "스시 롤",
  "전복죽",
  "해장국",
  "영양밥",
  "찹쌀탕수육",
  "멕시칸 볶음밥",
  "순대국",
  "깻잎전",
  "쌀국수 샐러드",
  "해물볶음밥",
  "육회비빔밥",
  "돈까스",
  "만두국",
  "오징어덮밥",
  "연어 덮밥",
  "치킨 카레",
  "베이컨 에그",
  "아메리칸 브렉퍼스트",
  "스테이크",
  "채소볶음",
  "두부조림",
  "카레 빵",
  "고기국수",
  "소고기 볶음",
  "새우튀김",
  "잡곡밥",
  "해물탕",
  "곱창전골",
  "순대볶음",
  "퀘사디아 (버섯)",
  "김치 볶음밥",
  "아보카도 토스트",
  "코코넛 카레",
  "피쉬앤칩스",
  "시금치 리조또",
  "두부 샐러드",
  "고추장 불고기",
  "템푸라",
  "브리또",
  "제철 해산물 스튜",
  "크로크무슈",
  "스시 샐러드",
  "토마토 파스타",
  "바질 페스토 파스타",
  "양배추 샐러드",
  "고추 잡채",
  "버섯 탕수육",
  "마파두부",
  "크리미치킨파스타",
  "한방 삼계탕",
  "멕시칸 부리또",
  "배추전",
  "연두부",
  "시래기국",
  "바나나 팬케이크",
  "쭈꾸미 볶음",
  "볶음우동",
  "파프리카 스튜",
  "낙지볶음",
  "마늘 볶음밥",
  "강된장찌개",
  "소고기 무국",
  "카프레제 샐러드",
  "미트 파이",
  "소시지 파스타",
  "해물 샤브샤브",
  "연어 스테이크",
  "아귀찜",
  "가지 볶음",
  "고소한 고구마 스프",
  "포케",
  "스팸 김밥",
  "제주 흑돼지 구이",
  "차돌된장찌개",
  "멕시칸 타코",
  "오렌지 치킨",
  "피망 볶음",
  "콩나물국",
  "해물 누룽지탕",
  "고추전",
  "버터 치킨",
  "키쉬",
  "검은콩밥",
  "배추김치전",
  "고등어 무조림",
  "양송이 크림스프",
  "모둠회",
  "찜닭",
  "애호박전",
  "청경채 볶음",
  "훈제 삼겹살",
  "미역줄기 볶음",
  "세비체",
  "피자 토스트",
  "방울토마토 샐러드",
  "연근 조림",
  "갈릭 새우",
  "모듬 샐러드",
  "아스파라거스 볶음",
  "간장계란밥",
  "쌀국수 볶음",
  "리코타 치즈 샐러드",
  "파히타",
  "새우 크림 파스타",
  "된장 비빔국수",
  "미소 된장국",
  "샤브샤브 샐러드",
  "칠리 새우",
  "햄버거 스테이크",
  "토마토 치킨 파스타",
  "버섯 크림 스프",
  "가츠동",
  "삼겹살 구이",
  "이탈리안 샌드위치",
  "매운 갈비찜",
  "치킨 샐러드 랩",
  "시금치 치즈 오믈렛",
  "부리또 볼",
  "도시락",
  "햄 스크램블 에그",
  "홍합 스튜",
  "오리불고기",
  "야채튀김",
  "차돌박이 구이",
  "단호박 스프",
  "순두부 비빔밥",
  "스파이시 피쉬 타코",
  "과일 스무디",
  "해물 미역국",
  "칼국수 스프",
  "굴전",
  "가지 마리네이드",
  "고구마 맛탕",
  "연어 훈제 샐러드",
  "새우 페스토 파스타",
  "닭가슴살 샐러드",
  "훈제 오리",
  "떡볶이 스프",
  "떡갈비",
  "고구마 스프",
  "전주 비빔밥",
  "미소된장국",
  "민트 요구르트",
  "콩국수",
  "쇠고기 불고기",
  "연어 타르타르",
  "자장면 볶음",
  "비프 웰링턴",
  "해물 볶음 국수",
  "오징어 무침",
  "야채 스프",
  "식빵 피자",
  "버터 리조또",
  "파스타 샐러드",
  "고추 잡채 볶음",
  "치킨 패터",
  "아보카도 연어 샐러드",
  "낙지 비빔밥",
  "양상추 샐러드",
  "다시마국",
  "시금치 된장국",
  "무생채",
  "닭고기와 퀴노아 샐러드",
  "김치전",
  "감자와 소시지 볶음",
  "타코 샐러드",
  "고구마 마요네즈 샐러드",
  "다진 소고기 볶음",
  "레몬 치킨",
  "모둠 전",
  "두부 스테이크",
  "찜닭 카레",
  "크림치즈 브리또",
  "해물 전",
  "굴비",
  "전복 샤브샤브",
  "양념 소세지",
  "라따뚜이",
  "파르메산 치킨",
  "콩나물 볶음",
  "바나나 크레페",
  "두부와 야채 볶음",
  "훈제 생선 샐러드",
  "비빔 냉면",
  "크림소스 리조또",
  "팟타이",
  "치킨 타코",
  "김치 볶음 우동",
  "홍합국",
  "메밀국수",
  "버터넛 스쿼시 스프",
  "코코넛 새우",
  "브로콜리 스프",
  "매운 소고기 스튜",
  "고기 카레",
  "파인애플 볶음밥",
  "해물 크림 파스타",
  "치킨 수프",
  "매운 소고기 볶음",
  "탕수육",
  "참치 샐러드",
  "검은콩 스프",
  "안동찜닭",
  "고추장 돼지고기",
  "시금치 오믈렛",
  "냉면"
];

const koreanNames = [
"비트코인",
"이더리움",
"네오",
"메탈",
"리플",
"이더리움클래식",
"스테이터스네트워크토큰",
"웨이브",
"넴",
"퀀텀",
"리스크",
"스팀",
"스텔라루멘",
"아더",
"아크",
"스토리지",
"그로스톨코인",
"에이다",
"스팀달러",
"파워렛저",
"비트코인골드",
"아이콘",
"이오스",
"트론",
"시아코인",
"온톨로지",
"질리카",
"폴리매쉬",
"제로엑스",
"룸네트워크",
"비트코인캐시",
"베이직어텐션토큰",
"아이오에스티",
"시빅",
"아이큐",
"아이오타",
"하이파이",
"온톨로지가스",
"가스",
"체인바운티",
"엘프",
"카이버네트워크",
"비트코인에스브이",
"쎄타토큰",
"쿼크체인",
"비트토렌트",
"모스코인",
"쎄타퓨엘",
"디센트럴랜드",
"앵커",
"아르고",
"코스모스",
"썬더코어",
"게임빌드",
"무비블록",
"왁스",
"헤데라",
"메디블록",
"밀크",
"에스티피",
"오브스",
"비체인",
"칠리즈",
"스톰엑스",
"디카르고",
"하이브",
"카바",
"아하토큰",
"체인링크",
"테조스",
"보라",
"저스트",
"크로노스",
"토카막네트워크",
"솔라",
"헌트",
"폴카닷",
"엠블",
"스트라티스",
"알파쿼크",
"골렘",
"메타디움",
"피르마체인",
"코박토큰",
"샌드박스",
"히포크랏",
"도지코인",
"스트라이크",
"펀디엑스",
"플로우",
"엑시인피니티",
"스택스",
"이캐시",
"솔라나",
"폴리곤에코시스템토큰",
"에이브",
"1인치네트워크",
"알고랜드",
"니어프로토콜",
"아발란체",
"쓰레스홀드",
"셀로",
"스테픈",
"앱토스",
"시바이누",
"마스크네트워크",
"아비트럼",
"멀티버스엑스",
"수이",
"더그래프",
"블러",
"이뮤터블엑스",
"세이",
"미나",
"크레딧코인",
"아스타",
"스페이스아이디",
"피스네트워크",
"맨틀",
"아카시네트워크",
"제타체인",
"바운스토큰",
"스타게이트파이낸스",
"빔",
"타이코",
"테더",
"온도파이낸스",
"레이어제로",
"블라스트",
"주피터",
"이더리움네임서비스",
"그래비티",
"펜들",
"에이셔",
"유에스디코인",
"유엑스링크",
"빅타임",
"너보스",
"웜홀",
"카브",
"인젝티브",
"캣인어독스월드",
"유니스왑",
"세이프",
"드리프트",
"어드벤처골드",
"페페",
"봉크",
"렌더토큰",
"무브먼트",
"매직에덴",
"모카버스",
"바나",
"소닉SVM",
];

const accessories = [
  "목걸이",
  "반지",
  "귀걸이",
  "팔찌",
  "시계",
  "헤어핀",
  "헤어밴드",
  "벨트",
  "선글라스",
  "모자",
  "스카프",
  "장갑",
  "타이",
  "넥타이",
  "핀",
  "포켓스퀘어",
  "애장품",
  "브로치",
  "귀찌",
  "손목시계",
  "핀턱",
  "이어링",
  "목도리",
  "슬리브",
  "목걸이 체인",
  "가방",
  "핸드백",
  "숄더백",
  "클러치백",
  "백팩",
  "파우치",
  "지갑",
  "카드지갑",
  "키링",
  "스톨",
  "장식핀",
  "반다나",
  "도시락백",
  "팔찌 세트",
  "피어싱",
  "고리 귀걸이",
  "체인 팔찌",
  "벨트백",
  "수건",
  "머리띠",
  "모자 핀",
  "캡",
  "버킷햇",
  "야구모자",
  "스카프링",
  "아이웨어",
  "베레모",
  "기관단총",
  "저격총",
  "싸울아비장검",
  "황금방패",
  "절대반지지"
];


const shoes = [
  "스니커즈",
  "로퍼",
  "구두",
  "부츠",
  "샌들",
  "슬리퍼",
  "힐",
  "플랫 슈즈",
  "밴딩 슈즈",
  "슬링백",
  "컨버스",
  "레인부츠",
  "운동화",
  "웨지힐",
  "드라이빙 슈즈",
  "앵클 부츠",
  "슬립온",
  "하이힐",
  "로우힐",
  "메리제인",
  "펌프스",
  "더비 슈즈",
  "옥스포드",
  "첼시 부츠",
  "크록스",
  "하프 부츠",
  "슬라이드 샌들",
  "스포티 샌들",
  "밴드 샌들",
  "스니커즈 부츠",
  "트레킹 슈즈",
  "레더 부츠",
  "워커 부츠",
  "에스파드리유",
  "플립플랍",
  "기타 샌들",
  "키높이 운동화",
  "피지컬 슈즈",
  "웨더 부츠",
  "소프트 슈즈",
  "골프화",
  "축구화",
  "야구화",
  "배구화",
  "슬링백 힐",
  "웨딩 슈즈",
  "애슬레틱 슈즈",
  "러닝화",
  "스카이힐",
  "비치 슈즈",
  "맨발의 청춘",
  "짚신",
  "헤르메스 날개 신발",
  "뽁뽁이 신발(뽁뽁소리나야됨)",
  "삼선 슬리퍼",
  "쪼리리"
];

const bottoms = [
  "청바지",
  "슬랙스",
  "면바지",
  "트레이닝 팬츠",
  "레깅스",
  "조거 팬츠",
  "카고 팬츠",
  "쇼츠",
  "스커트",
  "미니 스커트",
  "롱 스커트",
  "펜슬 스커트",
  "플리츠 스커트",
  "A라인 스커트",
  "진",
  "스키니진",
  "와이드 팬츠",
  "부츠컷 팬츠",
  "하이웨이스트 팬츠",
  "미디 스커트",
  "배기 바지",
  "벨벳 팬츠",
  "레더 팬츠",
  "플레어 팬츠",
  "슬림핏 바지",
  "니트 팬츠",
  "리넨 팬츠",
  "조리",
  "배기 바지",
  "슬릿 스커트",
  "세미 부츠컷",
  "컬러 바지",
  "인조 가죽 바지",
  "하이넥 팬츠",
  "체크 팬츠",
  "스트라이프 팬츠",
  "벨트 팬츠",
  "단추 팬츠",
  "포켓 팬츠",
  "오버사이즈 바지",
  "카프리 팬츠",
  "스판 바지",
  "와이드 레그 팬츠",
  "밴딩 팬츠",
  "플로랄 팬츠",
  "테이퍼드 팬츠",
  "애슬레저 팬츠",
  "스웨이드 팬츠",
  "청반바지",
  "트임 스커트",
  "온니팬츠",
  "누드",
  "비닐바지"
];

const tops = [
  "티셔츠",
  "셔츠",
  "블라우스",
  "후디",
  "스웨트셔츠",
  "맨투맨",
  "폴로 셔츠",
  "타이셔츠",
  "니트",
  "크롭탑",
  "롱슬리브",
  "반팔티",
  "긴팔티",
  "저지 티셔츠",
  "탑",
  "캐미솔",
  "브라탑",
  "디자이너 티셔츠",
  "슬리브리스",
  "셔츠드레스",
  "보디수트",
  "스카프 탑",
  "오프숄더 탑",
  "리브 니트",
  "버튼다운 셔츠",
  "리넨 셔츠",
  "트위드 탑",
  "플라워 탑",
  "스트라이프 셔츠",
  "하이넥 티셔츠",
  "로우넥 탑",
  "조끼",
  "기모 맨투맨",
  "기본 티셔츠",
  "롱탑",
  "허리끈 탑",
  "컬러블록 탑",
  "체크 셔츠",
  "데님 셔츠",
  "퍼프 소매 탑",
  "카디건",
  "트렌치 탑",
  "케이블 니트",
  "자수 티셔츠",
  "니트 탑",
  "슬림핏 셔츠",
  "오버사이즈 티셔츠",
  "레터링 티셔츠",
  "레이스 탑",
  "폴라 니트",
  "누드",
  "시스루",
  "언더브라",
  "언더븁",
  "한복",
  "갑옷",
  "방탄복"
];


const outerTypes = [
  "피코크",
  "다운",
  "후디",
  "코트",
  "자켓",
  "패딩",
  "트렌치코트",
  "바람막이",
  "블레이저",
  "맨투맨",
  "기모",
  "테디코트",
  "블루종",
  "롱코트",
  "숏코트",
  "레인코트",
  "사파리 자켓",
  "바이커 자켓",
  "체스터필드 코트",
  "퍼 자켓",
  "캐시미어 코트",
  "트위드 자켓",
  "플리스 자켓",
  "일자코트",
  "피크드 라펠 자켓",
  "그레이코트",
  "모직 자켓",
  "캔버스 자켓",
  "파카",
  "마운틴 자켓",
  "스포츠 자켓",
  "레더 자켓",
  "코듀로이 자켓",
  "체크 자켓",
  "헐리우드 코트",
  "시몬스 자켓",
  "비즈니스 자켓",
  "테크 자켓",
  "롱 후디",
  "캠프 자켓",
  "벤틀리 코트",
  "캐주얼 자켓",
  "프리미엄 자켓",
  "경량 패딩",
  "여름 자켓",
  "겨울 파카",
  "정장 자켓",
  "허리 길이 자켓",
  "플라워 자켓",
  "카고 자켓",
  "힙합 자켓",
  "없음",
  "곤룡포",
  "투명 망토",
  "천사의 날개"
];


function numberToKorean(number){
  var inputNumber  = number < 0 ? false : number;
  var unitWords    = ['', '만', '억', '조', '경'];
  var splitUnit    = 10000;
  var splitCount   = unitWords.length;
  var resultArray  = [];
  var resultString = '';

  for (var i = 0; i < splitCount; i++){
    var unitResult = (inputNumber % Math.pow(splitUnit, i + 1)) / Math.pow(splitUnit, i);
    unitResult = Math.floor(unitResult);
    if (unitResult > 0){
      resultArray[i] = unitResult;
    }
  }

  for (var i = 0; i < resultArray.length; i++){
    if(!resultArray[i]) continue;
    resultString = String(numberFormat(resultArray[i])) + unitWords[i] + resultString;
  }

  return resultString;
}

var cname = [
    "BTC" ,"ETH" ,"ETC" ,"XRP" ,"BCH" ,"QTUM" ,
    "BTG" ,"EOS" ,"ICX" ,"TRX" ,"ELF" ,"KNC" ,
    "GLM" ,"ZIL" ,"WAXP" ,"POWR" ,"LRC" ,"STEEM" ,
    "STRAX" ,"ZRX" ,"REP" ,"SNT" ,"ADA" ,"CTXC" ,
    "BAT" ,"THETA" ,"LOOM" ,"WAVES" ,"LINK" ,"ENJ" ,
    "VET" ,"MTL" ,"IOST" ,"QKC" ,"ATOLO" ,"AMO" ,"BSV" ,
    "ORBS" ,"TFUEL" ,"VALOR" ,"CON" ,"ANKR" ,"MIX" ,
    "CRO" ,"FX" ,"CHR" ,"MBL" ,"MXC" ,"FCT2" ,"TRV" ,
    "WOM" ,"BOA" ,"MEV" ,"SXP" ,"COS" ,"EL" ,"HIVE" ,
    "XPR" ,"VRA" ,"FIT" ,"EGG" ,"BORA" ,"ARPA" ,"CTC" ,
    "APM" ,"CKB" ,"AERGO" ,"CENNZ" ,"EVZ" ,"QTCON" ,
    "UNI" ,"YFI" ,"UMA" ,"AAVE" ,"COMP" ,"REN" ,"BAL" ,
    "RSR" ,"NMR" ,"RLC" ,"UOS" ,"SAND" ,"STPT" ,"GOM2" ,"BEL" ,
    "OBSR" ,"ORC" ,"POLA" ,"ADP" ,"DVI" ,"GHX" ,"MVC" ,"BLY" ,
    "WOZX" ,"ANV" ,"GRT" ,"BIOT" ,"SNX" ,"SOFI" ,"GRACY" ,"OXT" ,
    "LINA" ,"MAP" ,"AQT" ,"PLA" ,"WIKEN" ,"CTSI" ,"MANA" ,"LPT" ,
    "MKR" ,"SUSHI" ,"ASM" ,"PUNDIX" ,"CELR" ,"ARW" ,"FRONT" ,"RLY" ,
    "OCEAN" ,"BFC" ,"ALICE" ,"OGN" ,"COTI" ,"CAKE" ,"BNT" ,
    "XVS" ,"SWAP" ,"CHZ" ,"AXS" ,"DAO" ,"SIX" ,"DAI" ,"SHIB" ,
    "MATIC" ,"WOO" ,"ACH" ,"VELO" ,"XLM" ,"WICC" ,"ONT" ,
    "META" ,"KLAY" ,"ONG" ,"ALGO" ,"JST" ,"XTZ" ,"MLK" ,"DOT" ,
    "ATOM" ,"SSX" ,"TEMCO" ,"DOGE" ,"KSM" ,"CTK" ,"XYM" ,"BNB" ,
    "NFT" ,"SUN" ,"XEC" ,"SOL" ,"LN" ,"EGLD" ,"GO" ,"DFA" ,"C98" ,
    "MED" ,"BOBA" ,"DYDX" ,"FLOW" ,"GALA" ,"BTT" ,"EFI" ,"JASMY" ,
    "TITAN" ,"REQ" ,"CSPR" ,"AVAX" ,"TDROP" ,"FANC" ,"NPT" ,"REI" ,
    "T" ,"MBX" ,"GMT" ,"TAVA" ,"DAR" ,"ALT" ,"XCN" ,"GXA" ,"AZIT" ,
    "FLR" ,"SFP" ,"FITFI" ,"STAT" ,"CRTS" ,"VIX" ,"LBL" ,"FLZ" ,"LM" ,
    "APT" ,"BLUR" ,"OAS" ,"HOOK" ,"ONIT" ,"OP" ,"GMX" ,"XPLA" ,"ARB" ,
    "INJ" ,"RPL" ,"CFX" ,"LDO" ,"SUI"
];

function symbolcheck(symbol) {
    var find = false;
    for (var i = 0; i < cname.length; i++) {
        if (symbol.toLowerCase() === cname[i].toLowerCase()) {
            find = true;
            break;
        }
    }
    return find;
}

function bithumb_price(symbol) {
  try {
    var data = Utils.getWebText("https://api.bithumb.com/public/ticker/" + symbol);
    data = data.split("closing_price")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    return " : ￦" + data.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "\n";
  } catch (error) {
    return symbol + " : 빗썸 시세를 가져올 수 없습니다.\n";
  }
}

function sotso_calcul(data)
{
  
  if (!data.includes(".")) {
        return data;
    }
  
  var price = data.split(".")[0];
  var sotso = data.split(".")[1].slice(0, 4); 

  var realsotso
  if (sotso === "0000") {
    realsotso = "";
  } else {
    if (price.length > 2) {
      realsotso = "";
    } else {
      if (sotso.endsWith('00')) {
        sotso = sotso.slice(0, -2);
      }
      realsotso = "." + sotso;
    }
  }

  return price + realsotso;
}

function upbit_rate_str(data) {
  var result;

  var signed_change_rate = data.split("signed_change_rate")[1].split(":")[1].split(",")[0];
  var change_rate = data.split("change_rate")[1].split(":")[1].split(",")[0];
 
  var signed = "-";
  if (signed_change_rate.slice(0,1) === "0") {
    signed = "+";
  }

  var rate = sotso_calcul(change_rate) * 100;

  result = signed + rate.toFixed(2) + "% | ";

  return result;
}

function upbit_rate(symbol) {
  var result;
  var data = "";

  try {
    data = Utils.getWebText("https://api.upbit.com/v1/ticker?markets=" + symbol);
  } catch (error){
    return "error";
  }

  var signed_change_rate = data.split("signed_change_rate")[1].split(":")[1].split(",")[0];
  var change_rate = data.split("change_rate")[1].split(":")[1].split(",")[0];
 
  var signed = "-";
  if (signed_change_rate.slice(0,1) === "0") {
    signed = "+";
  }

  var rate = sotso_calcul(change_rate) * 100;

  result = signed + rate.toFixed(2) + "% | ";

  return result;
}

function upbit_all_price() {
  var result = "";
  var data = "";
  try {
    data = Utils.getWebText(API_URLS.UPBIT_ALL);
  } catch (error) {
    return "error";
  }

var btc = data.split("KRW-BTC")[1];
var eth = data.split("KRW-ETH")[1];
var xrp = data.split("KRW-XRP")[1];
var atom = data.split("KRW-ATOM")[1];
var ada = data.split("KRW-ADA")[1];
var sol = data.split("KRW-SOL")[1];
var doge = data.split("KRW-DOGE")[1];
var sui = data.split("KRW-SUI")[1];
var avax = data.split("KRW-AVAX")[1];
var link = data.split("KRW-LINK")[1];

result += upbit_info_str(btc) + " : 비트코인\n";
result += upbit_info_str(eth) + " : 이더리움\n";
result += upbit_info_str(xrp) + " : 리플\n";
result += upbit_info_str(atom) + " : 코스모스\n";
result += upbit_info_str(ada) + " : 에이다\n";
result += upbit_info_str(sol) + " : 솔라나\n";
result += upbit_info_str(doge) + " : 도지코인\n";
result += upbit_info_str(sui) + " : 수이\n";
result += upbit_info_str(avax) + " : 아발란체\n";
result += upbit_info_str(link) + " : 체인링크";

return result;
}

function upbit_all_rate() {
  var result = "";
  var data = "";

  try {
    data = Utils.getWebText(API_URLS.UPBIT_ALL);
  } catch (error){
    return "error";
  }

  var btc = data.split("KRW-BTC")[1];
  var eth = data.split("KRW-ETH")[1];
  var xrp = data.split("KRW-XRP")[1];
  var atom = data.split("KRW-ATOM")[1];
  var ada = data.split("KRW-ADA")[1];
  var sol = data.split("KRW-SOL")[1];
  var doge = data.split("KRW-DOGE")[1];
  var sui = data.split("KRW-SUI")[1];
  var avax = data.split("KRW-AVAX")[1];
  var ondo = data.split("KRW-ONDO")[1];
 
  result += upbit_rate_str(btc) + " | 비트코인";
  result += "\n" + upbit_rate_str(eth) + " | 이더리움";
  result += "\n" + upbit_rate_str(xrp) + " | 리플";
  result += "\n" + upbit_rate_str(atom) + " | 코스모스";
  result += "\n" + upbit_rate_str(ada) + " | 에이다";
  result += "\n" + upbit_rate_str(sol) + " | 솔라나";
  result += "\n" + upbit_rate_str(doge) + " | 도지코인";
  result += "\n" + upbit_rate_str(sui) + " | 수이";
  result += "\n" + upbit_rate_str(avax) + " | 아발란체";
  result += "\n" + upbit_rate_str(ondo) + " | 온도파이낸스";

  return result;
}

function upbit_info_str(data) {
  var result;

  var change_rate = data.split("change_rate")[1].split(":")[1].split(",")[0];
  var signed_change_rate = data.split("signed_change_rate")[1].split(":")[1].split(",")[0];
  var ori_price = data.split("trade_price")[1].split(":")[1].split(",")[0];
  var price = ori_price.split(".")[0];
  var sotso = ori_price.split(".")[1].slice(0, 4); 

  var realsotso
  if (sotso === "0000") {
    realsotso = "";
  } else {
    if (price.length > 2) {
      realsotso = "";
    } else {
      if (sotso.endsWith('00')) {
        sotso = sotso.slice(0, -2);
      }
      realsotso = "." + sotso;
    }
  }

  var signed = "-";
  if (signed_change_rate.startsWith('0')) {
    signed = "+";
  }

  var rate = sotso_calcul(change_rate) * 100;

  result = signed + rate.toFixed(2) + "% | " + "￦" + 
  price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + realsotso + "원";

  return result;
}

function upbit_info(symbol) {
  var result;
  var data = "";

  try {
    data = Utils.getWebText("https://api.upbit.com/v1/ticker?markets=" + symbol);
  } catch (error){
    return "error";
  }

  var change_rate = data.split("change_rate")[1].split(":")[1].split(",")[0];
  var signed_change_rate = data.split("signed_change_rate")[1].split(":")[1].split(",")[0];
  var ori_price = data.split("trade_price")[1].split(":")[1].split(",")[0];
  var price = ori_price.split(".")[0];
  var sotso = ori_price.split(".")[1].slice(0, 4); 

  var realsotso
  if (sotso === "0000") {
    realsotso = "";
  } else {
    if (price.length > 2) {
      realsotso = "";
    } else {
      if (sotso.endsWith('00')) {
        sotso = sotso.slice(0, -2);
      }
      realsotso = "." + sotso;
    }
  }

  var signed = "-";
  if (signed_change_rate.startsWith('0')) {
    signed = "+";
  }

  var rate = sotso_calcul(change_rate) * 100;

  result = " : " + signed + rate.toFixed(2) + "% | " + "￦" + 
  price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + realsotso + "원";

  return result;
}

function price() {
  var result = "================\nRizon Validator Club\nCurrent Price\n================\n";

  result += bithumb_price("atolo");
  result += "\n================\nCoin Current Price(bithumb)\n================\n";
  result += bithumb_price("btc");
  result += bithumb_price("eth");
  result += bithumb_price("xrp");
  result += bithumb_price("atom");
  result += bithumb_price("ada");
  result += bithumb_price("sol");
  result += bithumb_price("klay");
  result += bithumb_price("med");

  return result;
}

function total_c(symbol) {
  var result = "============\nRizon Validator\nClub Total Status\n============\n";
  try {
    var data = Utils.getWebText("https://api.bithumb.com/public/ticker/" + symbol);
    var openp = data.split("prev_closing_price")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var closep = data.split("closing_price")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var rate = (closep - openp) / openp * 100;
    var prev_closing_price = openp;
    var max_price = data.split("max_price")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var min_price = data.split("min_price")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var units_traded = data.split("units_traded")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var acc_trade_value = data.split("acc_trade_value")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var units_traded_24 = data.split("units_traded_24H")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var acc_trade_value_24 = data.split("acc_trade_value_24H")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var flucate_24 = data.split("fluctate_24H")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var flucate_rate_24 = data.split("fluctate_rate_24H")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");

    result += symbol + " - \n시작가 : " + openp.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n";
    result += "현재가 : " + closep.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n" + "등락률 : " + Math.round(rate * 100) / 100 + "%\n\n";
    result += "전일 종가 : " + prev_closing_price.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n";
    result += "최고가(00시 기준) : " + max_price.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n";
    result += "최저가(00시 기준) : " + min_price.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n\n";
    result += "거래량(00시 기준) : " + numberToKorean(units_traded) + "개\n";
    result += "거래 금액 (00시 기준) : " + numberToKorean(acc_trade_value) + "원\n\n";
    result += "거래량(24시간 기준) : " + numberToKorean(units_traded_24) + "개\n";
    result += "거래 금액 (24시간 기준) : " + numberToKorean(acc_trade_value_24) + "원\n\n";
    result += "변동가(24시간 기준) : " + flucate_24.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n";
    result += "변동률(24시간 기준) : " + flucate_rate_24.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "%\n";

    return result;
  } catch (error) {
    return result + symbol + " : 빗썸 상세 정보를 가져올 수 없습니다.";
  }
}

function rate_c(symbol) {
  try {
    var data = Utils.getWebText("https://api.bithumb.com/public/ticker/" + symbol);
    var openp = data.split("prev_closing_price")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var closep = data.split("closing_price")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");
    var rate = (closep - openp) / openp * 100;
    return symbol + " - \n시작가 : " + openp.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n" + "현재가 : " + closep.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n" + "등락률 : " + Math.round(rate * 100) / 100 + "%\n";
  } catch (error) {
    return symbol + " : 빗썸 시세를 가져올 수 없습니다.";
  }
}


function kimp(symbol) {
  try {
    var data = Utils.getWebText("https://api.bithumb.com/public/ticker/" + symbol);
    data = data.split("closing_price")[1].split(":")[1].split(",")[0].replace("\"","").replace("\"","");

    var data2 = Utils.getWebText("https://api.gateio.ws/api/v4/spot/tickers?currency_pair=BTC_USDT");
    var data3 = Utils.getWebText("https://api.frankfurter.app/latest?from=USD");

    var price = data2.split("last")[1].split(",")[0].split("\"")[2].split("\"")[0];
    var current = data3.split("KRW")[1].split(":")[1].split(",")[0];
    var real = price * current;

    var manas = data - real;
    var kkp = (manas / real) * 100;

    return "김프 : " + kkp.toFixed(3) + "%\n원화가 : " + data.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n해외가 : " + real.toFixed(0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원";
  } catch (error) {
    return "김프 정보를 가져올 수 없습니다. (빗썸/Gate.io/환율 API 확인 필요)";
  }
}

function nasdaq() {
  try {
    var reposn = Utils.getWebText("https://query1.finance.yahoo.com/v8/finance/chart/^IXIC?region=US&lang=en-US");
    var current = reposn.split("regularMarketPrice")[1].split(",")[0].split("\"")[1].split(":")[1];
    var closep = reposn.split("previousClose")[1].split(",")[0].split("\"")[1].split(":")[1];
    var rate = (closep - current) / current * 100;
    return "나스닥 \n 지수 : " + current.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "\n 어제종가 : " + closep.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "\n 등락률 : " + Math.round(rate * 100) / 100 + "%\n";
  } catch (error) {
    return "나스닥 정보를 가져올 수 없습니다. (Yahoo Finance API 확인 필요)";
  }
}

function jongmok(symbol) {
  try {
    var reposn = Utils.getWebText("https://query1.finance.yahoo.com/v8/finance/chart/" + symbol + "?region=US&lang=en-US");
    var current = reposn.split("regularMarketPrice")[1].split(",")[0].split("\"")[1].split(":")[1];
    var closep = reposn.split("previousClose")[1].split(",")[0].split("\"")[1].split(":")[1];
    var rate = (closep - current) / current * 100;
    return symbol + "\n 현재 주가 : " + current + "\n 어제종가 : " + closep + "\n 등락률 : " + Math.round(rate * 100) / 100 + "%\n";
  } catch (error) {
    return symbol + " : 주가 정보를 가져올 수 없습니다. (Yahoo Finance API 확인 필요)";
  }
}

function jongmok_kr(symbol) {
  try {
    var reposn = Utils.getWebText("https://query1.finance.yahoo.com/v8/finance/chart/" + symbol + "?region=KR&lang=ko-KR");
    var current = reposn.split("regularMarketPrice")[1].split(",")[0].split("\"")[1].split(":")[1];
    var closep = reposn.split("previousClose")[1].split(",")[0].split("\"")[1].split(":")[1];
    var rate = (closep - current) / current * 100;
    return symbol + "\n 현재 주가 : " + current.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "\n 어제 종가 : " + closep.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "\n 등락률 : " + Math.round(rate * 100) / 100 + "%\n";
  } catch (error) {
    return symbol + " : 주가 정보를 가져올 수 없습니다. (Yahoo Finance API 확인 필요)";
  }
}

function mexc_price(symbol) {
  try {
    var data = Utils.getWebText("https://www.mexc.com/open/api/v2/market/ticker");
    var price = data.split("ATOLO_USDT")[1].split("last")[1].split(",")[0].split("\"")[2].split("\"")[0];
    return symbol + " : $" + price;
  } catch (error) {
    return symbol + " : MEXC 시세를 가져올 수 없습니다.";
  }
}

function gate_io_price(symbol) {
  try {
    var data = Utils.getWebText("https://api.gateio.ws/api/v4/spot/tickers?currency_pair=" + symbol);
    var data2 = Utils.getWebText("https://finance.naver.com/marketindex/");

    var price = data.split("last")[1].split(",")[0].split("\"")[2].split("\"")[0];
    var current = data2.split("미국 USD")[1].split("MainListItem_price")[1].split("</span>")[0].split(">")[1].split(".")[0].replace(",", "");
    var real = (price * current).toFixed(3);

    return symbol + " : \n$" + price + "\n원화 : " + real + "원";
  } catch (error) {
    return symbol + " : Gate.io 시세를 가져올 수 없습니다.";
  }
}

function attendance(sender) {
  var result = "";
  var randomidx = Math.floor(Math.random() * rollet.length);

  result += "[ " + sender + " ]님의\n운세 : ";
  result += rollet[randomidx];

  return result;
}

function allco(sender) {
  var result = "";
  var randomidx = Math.floor(Math.random() * koreanNames.length);

  result += "[ " + sender + " ]님의\n코인 : ";
  result += koreanNames[randomidx];

  return result;
}

function binance_full() {
  try {
    var data = Utils.getWebText("https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT");
    var price = data.split("price")[1].split("\"")[2].split(".")[0];
    var onefix = price / 1000;
    return "BTC : $" + price.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + " 달러\n" + onefix.toFixed(2) + "K";
  } catch (error) {
    return "BTC : 바이낸스 시세를 가져올 수 없습니다.";
  }
}

function binance() {
  try {
    var data = Utils.getWebText("https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT");
    var price = data.split("price")[1].split("\"")[2].split(".")[0];
    return (price / 1000).toFixed(2) + "K";
  } catch (error) {
    return "BTC : 바이낸스 시세를 가져올 수 없습니다.";
  }
}

function binance_e() {
  try {
    var data = Utils.getWebText("https://api.binance.com/api/v3/ticker/price?symbol=ETHUSDT");
    var price = data.split("price")[1].split("\"")[2].split(".")[0];
    return (price / 1000).toFixed(2) + "K";
  } catch (error) {
    return "ETH : 바이낸스 시세를 가져올 수 없습니다.";
  }
}

function choi_sin() {
  try {
    var data = Utils.getWebText("https://api.coinness.com/feed/v1/issue?limit=5");
    var obj = data.split("},");
    var title1 = obj[0].split("title")[1].split(":")[1].split("url")[0];
    var title2 = obj[1].split("title")[1].split(":")[1].split("url")[0];
    var title3 = obj[2].split("title")[1].split(":")[1].split("url")[0];
    var title4 = obj[3].split("title")[1].split(":")[1].split("url")[0];
    var title5 = obj[4].split("title")[1].split(":")[1].split("url")[0];

    var data2 = Utils.getWebText("https://api.coinness.com/feed/v1/breaking-news");
    var obj2 = data2.split("},");
    var sub1 = obj2[0].split("title")[1].split(":")[1].split("content")[0];
    var sub2 = obj2[1].split("title")[1].split(":")[1].split("content")[0];
    var sub3 = obj2[2].split("title")[1].split(":")[1].split("content")[0];

    var result = "브레이킹 뉴스 \n1. " +
    sub1.slice(0, -2) + "\n2. " +
    sub2.slice(0, -2) + "\n3. " +
    sub3.slice(0, -2) + "\n\n" +
    "실시간 이슈 \n1. " +
    title1.slice(0, -2) + "\n2. " +
    title2.slice(0, -2) + "\n3. " +
    title3.slice(0, -2) + "\n4. " +
    title4.slice(0, -2) + "\n5. " +
    title5.slice(0, -2);
    return result.replace("\\", "");
  } catch (error) {
    return "코인니스 뉴스를 가져올 수 없습니다.";
  }
}

function silsigan() {
  try {
    var data2 = Utils.getWebText("https://api.coinness.com/feed/v1/breaking-news");
    var obj2 = data2.split("},");
    var sub1 = obj2[0].split("title")[1].split(":")[1].split("content")[0];
    var sub2 = obj2[1].split("title")[1].split(":")[1].split("content")[0];
    var sub3 = obj2[2].split("title")[1].split(":")[1].split("content")[0];
    var sub4 = obj2[3].split("title")[1].split(":")[1].split("content")[0];
    var sub5 = obj2[4].split("title")[1].split(":")[1].split("content")[0];
    var sub6 = obj2[5].split("title")[1].split(":")[1].split("content")[0];
    var sub7 = obj2[6].split("title")[1].split(":")[1].split("content")[0];
    var sub8 = obj2[7].split("title")[1].split(":")[1].split("content")[0];

    var result = "실시간 뉴스 \n\n1. " +
    sub1.slice(0, -2) + "\n2. " +
    sub2.slice(0, -2) + "\n3. " +
    sub3.slice(0, -2) + "\n4. " +
    sub4.slice(0, -2) + "\n5. " +
    sub5.slice(0, -2) + "\n6. " +
    sub6.slice(0, -2) + "\n7. " +
    sub7.slice(0, -2) + "\n8. " +
    sub8.slice(0, -2);
    return result.replace("\\", "");
  } catch (error) {
    return "실시간 뉴스를 가져올 수 없습니다. (코인니스 API 확인 필요)";
  }
}

function coinpan_info() {
  try {
    var data = Utils.getWebText("https://api.coinness.com/feed/v1/issue?limit=5");
    var obj = data.split("},");
    var title1 = obj[0].split("title")[1].split(":")[1].split("url")[0];
    var title2 = obj[1].split("title")[1].split(":")[1].split("url")[0];
    var title3 = obj[2].split("title")[1].split(":")[1].split("url")[0];
    var title4 = obj[3].split("title")[1].split(":")[1].split("url")[0];
    var title5 = obj[4].split("title")[1].split(":")[1].split("url")[0];

    var data2 = Utils.getWebText("https://api.coinness.com/feed/v1/breaking-news");
    var obj2 = data2.split("},");
    var sub1 = obj2[0].split("title")[1].split(":")[1].split("content")[0];
    var sub2 = obj2[1].split("title")[1].split(":")[1].split("content")[0];
    var sub3 = obj2[2].split("title")[1].split(":")[1].split("content")[0];
    var sub4 = obj2[3].split("title")[1].split(":")[1].split("content")[0];
    var sub5 = obj2[4].split("title")[1].split(":")[1].split("content")[0];
    var sub6 = obj2[5].split("title")[1].split(":")[1].split("content")[0];
    var sub7 = obj2[6].split("title")[1].split(":")[1].split("content")[0];
    var sub8 = obj2[7].split("title")[1].split(":")[1].split("content")[0];

    var con1 = obj2[0].split("content")[1].split(":")[1].split("thumbnailImage")[0];
    var con2 = obj2[1].split("content")[1].split(":")[1].split("thumbnailImage")[0];
    var con3 = obj2[2].split("content")[1].split(":")[1].split("thumbnailImage")[0];
    var con4 = obj2[3].split("content")[1].split(":")[1].split("thumbnailImage")[0];
    var con5 = obj2[4].split("content")[1].split(":")[1].split("thumbnailImage")[0];
    var con6 = obj2[5].split("content")[1].split(":")[1].split("thumbnailImage")[0];
    var con7 = obj2[6].split("content")[1].split(":")[1].split("thumbnailImage")[0];
    var con8 = obj2[7].split("content")[1].split(":")[1].split("thumbnailImage")[0];

    var result = "브레이킹 뉴스 \n\n1. " +
    sub1.slice(0, -2) + "\n" +
    con1.slice(0, -2) + "\n\n2. " +
    sub2.slice(0, -2) + "\n" +
    con2.slice(0, -2) + "\n\n3. " +
    sub3.slice(0, -2) + "\n" +
    con3.slice(0, -2) + "\n\n4. " +
    sub4.slice(0, -2) + "\n" +
    con4.slice(0, -2) + "\n\n5. " +
    sub5.slice(0, -2) + "\n" +
    con5.slice(0, -2) + "\n\n6. " +
    sub6.slice(0, -2) + "\n" +
    con6.slice(0, -2) + "\n\n7. " +
    sub7.slice(0, -2) + "\n" +
    con7.slice(0, -2) + "\n\n8. " +
    sub8.slice(0, -2) + "\n" +
    con8.slice(0, -2) + "\n\n" +
    "실시간 이슈 \n1. " +
    title1.slice(0, -2) + "\n2. " +
    title2.slice(0, -2) + "\n3. " +
    title3.slice(0, -2) + "\n4. " +
    title4.slice(0, -2) + "\n5. " +
    title5.slice(0, -2);
    return result.replace("\\", "");
  } catch (error) {
    return "상세 뉴스를 가져올 수 없습니다. (코인니스 API 확인 필요)";
  }
}

function upbit_price(symbol) {
  var result = "";
  var data = "";

  try {
    data = Utils.getWebText("https://api.upbit.com/v1/ticker?markets=" + symbol);
  } catch (error) {
    return "error";
  }


  var open_price = data.split("opening_price")[1].split(":")[1].split(",")[0];
  var high_price = data.split("high_price")[1].split(":")[1].split(",")[0];
  var low_price = data.split("low_price")[1].split(":")[1].split(",")[0];
  var signed_change_price = data.split("signed_change_price")[1].split(":")[1].split(",")[0];
  var signed_change_rate = data.split("signed_change_rate")[1].split(":")[1].split(",")[0];
  var change_price = data.split("change_price")[1].split(":")[1].split(",")[0];
  var change_rate = data.split("change_rate")[1].split(":")[1].split(",")[0];
  var highest_52_week_price = data.split("highest_52_week_price")[1].split(":")[1].split(",")[0];
  var highest_52_week_date = data.split("highest_52_week_date")[1].split(":")[1].split(",")[0];
  var lowest_52_week_price = data.split("lowest_52_week_price")[1].split(":")[1].split(",")[0];
  var lowest_52_week_date = data.split("lowest_52_week_date")[1].split(":")[1].split(",")[0];
  
  var ori_price = data.split("trade_price")[1].split(":")[1].split(",")[0];
  var price = ori_price.split(".")[0];
  var sotso = ori_price.split(".")[1].slice(0, 4); 

  var realsotso
  if (sotso === "0000") {
    realsotso = "";
  } else {
    if (price.length > 2) {
      realsotso = "";
    } else {
      if (sotso.endsWith('00')) {
        sotso = sotso.slice(0, -2);
      }
      realsotso = "." + sotso;
    }
  }

  var signed = "-";
  if (signed_change_rate.startsWith('0')) {
    signed = "+";
  }

  var rate = sotso_calcul(change_rate) * 100;

  result = symbol.split("KRW-")[1] + " : " + 
  price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + realsotso + "원\n" + 
  "변동률 : " + signed + rate.toFixed(2) + "%\n" +
  "변동가 : " + signed + sotso_calcul(change_price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n" +
"52주 최고가 : " + sotso_calcul(highest_52_week_price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n" +
"52주 최저가 : " + sotso_calcul(lowest_52_week_price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n" +
  "​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​​\
​__________________________\
\
\
\n" + 
"시작가 : " + sotso_calcul(open_price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n" +
"오늘 최고가 : " + sotso_calcul(high_price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n" +
"오늘 최저가 : " + sotso_calcul(low_price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n" +
"52주 최고가 날짜 : " + highest_52_week_date + "\n" +
"52주 최저가 날짜 : " + lowest_52_week_date;

/*+ 
  "\n 어제종가 : " + numberToKorean(data[0].opening_price) + 
  "\n 등락률 : " + Math.round(data[0].signed_change_rate * 100).toFixed(2) + "%";
*/
  return result;
}

function muk(sender) {
  var result = "";
  var randomidx = Math.floor(Math.random() * mukmenu.length);

  result += "[ " + sender + " ]님의\n음식 : ";
  result += mukmenu[randomidx];

  return result;
}

function sun_rait() {
  try {
    var data = Utils.getWebText("https://fapi.binance.com/futures/data/globalLongShortAccountRatio?symbol=BTCUSDT&period=1h&limit=1");
    var longr = data.split("longAccount")[1].split(",")[0];
    var minus = data.split("longShortRatio")[1].split(",")[0];
    var shortr = data.split("shortAccount")[1].split(",")[0];

    return "롱 비율" + longr + "\n" +
           "숏 비율" + shortr + "\n" +
           "차이" + minus + "\n" +
           "바이낸스 1시간 롱숏 비율 기준";
  } catch (error) {
    return "롱숏 비율을 가져올 수 없습니다. (바이낸스 API 확인 필요)";
  }
}

function codi(sender) {
  var result = "";
  var outeridx = Math.floor(Math.random() * outerTypes.length);
  var topsidx = Math.floor(Math.random() * tops.length);
  var bottomsidx = Math.floor(Math.random() * bottoms.length);
  var shoesidx = Math.floor(Math.random() * shoes.length);
  var accessoriesidx = Math.floor(Math.random() * accessories.length);

  result += "[ " + sender + " ]님의\n코디 : ";
  result += "\n아웃터 : ";
  result += outerTypes[outeridx];
  result += "\n상의 : ";
  result += tops[topsidx];
  result += "\n하의 : ";
  result += bottoms[bottomsidx];
  result += "\n신발 : ";
  result += shoes[shoesidx];
  result += "\n악세사리 : ";
  result += accessories[accessoriesidx];
  
  return result;
}

function jangse(sender) {
  var result = "";

  var randomidx = Math.floor(Math.random() * mupho.length);

  result += "[ " + sender + " ]님의\n장세 : ";
  result += mupho[randomidx];
  return result;
}

function hwanyul()
{
  try {
    var data = Utils.getWebText("https://m.search.naver.com/p/csearch/content/qapirender.nhn?key=calculator&pkid=141&q=%ED%99%98%EC%9C%A8&where=m&u1=keb&u6=standardUnit&u7=0&u3=USD&u4=KRW&u8=down&u2=1");
    var price = data.split("},")[1].split("subValue")[1].split("currencyUnit")[0].split(":")[1];
    return "환율 : " + price.split("원")[0] + "원";
  } catch (error) {
    return "환율 정보를 가져올 수 없습니다. (네이버 API 확인 필요)";
  }
}

function weather()
{
  try {
    var data = Utils.getWebText("https://wttr.in/Seoul?format=%C+%t");
    return "서울 날씨 : " + data;
  } catch (error) {
    return "날씨 정보를 가져올 수 없습니다. (wttr.in 확인 필요)";
  }
}

function domi()
{
  try {
    var data = Utils.getWebText("https://api.coingecko.com/api/v3/global");
    var btcdomi = data.split("market_cap_percentage")[1]
                    .split("btc")[1]
                    .split("eth")[0]
                    .split(":")[1];
    var ethdomi = data.split("market_cap_percentage")[1]
                    .split("eth")[1]
                    .split("usdt")[0]
                    .split(":")[1];
    var usdtdomi = data.split("market_cap_percentage")[1]
                    .split("usdt")[1]
                    .split("xrp")[0]
                    .split(":")[1];
    var xrpdomi = data.split("market_cap_percentage")[1]
                    .split("xrp")[1]
                    .split("bnb")[0]
                    .split(":")[1];
    var soldomi = data.split("market_cap_percentage")[1]
                    .split("sol")[1]
                    .split("usdc")[0]
                    .split(":")[1];

    return "coingeko 기준 참돔 : \n"
           + "비트 도미 : " + parseFloat(btcdomi.replace(/:|,/g, '')).toFixed(2) + "%\n"
           + "이더 도미 : " + parseFloat(ethdomi.replace(/:|,/g, '')).toFixed(2) + "%\n"
           + "테더 도미 : " + parseFloat(usdtdomi.replace(/:|,/g, '')).toFixed(2) + "%\n"
           + "리플 도미 : " + parseFloat(xrpdomi.replace(/:|,/g, '')).toFixed(2) + "%\n"
           + "솔라나 도미 : " + parseFloat(soldomi.replace(/:|,/g, '')).toFixed(2) + "%";
  } catch (error) {
    return "도미넌스 정보를 가져올 수 없습니다. (CoinGecko API 확인 필요)";
  }
}

function fear()
{
  try {
    var data = Utils.getWebText("https://api.alternative.me/fng/?limit=1");
    var value = data.split("value")[1].split(",")[0];
    var dgree = data.split("value_classification")[1].split(",")[0];
    return "공포 지수 : " + value + "\n"
            + "단계 : " + dgree;
  } catch (error) {
    return "공포탐욕지수를 가져올 수 없습니다. (alternative.me API 확인 필요)";
  }
}

function seokwoo() {
  var result = "";
  
  result = "준비중..";
  return result;
}

function gongpo() {
  try {
    return Utils.parse("https://coinpan.com/");
  } catch (error) {
    return "코인판 정보를 가져올 수 없습니다.";
  }
}

// var check = [];
// let reset;

// function countaddtend(sender) {
//  let sw = "";
//  sw += ". " + sender;
//  check.push(sw);
//  return sw;
// }

function jeongse() {
  var ZWS = "\u200b".repeat(800) + "\n";
  var result = "";

  // ── 1. 정세 종합 평가 (최상단) ──────────────────────
  try {
    // 달러/원 환율
    var fxData = Utils.getWebText(API_URLS.NAVER_EXCHANGE);
    var usdkrw = parseFloat(fxData.split("},")[1].split("subValue")[1].split("currencyUnit")[0].split(":")[1].split("원")[0].replace(/,/g, ''));

    // 나스닥
    var nasdaqRaw = Utils.getWebText("https://query1.finance.yahoo.com/v8/finance/chart/%5EIXIC?region=US&lang=en-US");
    var nasdaqCur  = parseFloat(nasdaqRaw.split("regularMarketPrice")[1].split(",")[0].split("\"")[1].split(":")[1]);
    var nasdaqPrev = parseFloat(nasdaqRaw.split("previousClose")[1].split(",")[0].split("\"")[1].split(":")[1]);
    var nasdaqRate = (nasdaqCur - nasdaqPrev) / nasdaqPrev * 100;

    // S&P500
    var spRaw  = Utils.getWebText("https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?region=US&lang=en-US");
    var spCur  = parseFloat(spRaw.split("regularMarketPrice")[1].split(",")[0].split("\"")[1].split(":")[1]);
    var spPrev = parseFloat(spRaw.split("previousClose")[1].split(",")[0].split("\"")[1].split(":")[1]);
    var spRate = (spCur - spPrev) / spPrev * 100;

    // 금 (안전자산 선호도 지표)
    var goldData = fetchYahoo("GC%3DF");
    var goldRate = goldData.rate;

    // ── 점수 계산 (범위: -6 ~ +6) ──
    var score = 0;

    // 달러 강도: 강세 = 위험회피 = 리스크오프 (-2 ~ +2)
    if      (usdkrw >= 1450) score -= 2;
    else if (usdkrw >= 1400) score -= 1;
    else if (usdkrw >= 1340) score += 1;
    else                     score += 2;

    // 나스닥 등락 (-2 ~ +2)
    if      (nasdaqRate <= -2) score -= 2;
    else if (nasdaqRate <   0) score -= 1;
    else if (nasdaqRate <   2) score += 1;
    else                       score += 2;

    // S&P500 등락 (-1 ~ +1)
    if      (spRate < -1) score -= 1;
    else if (spRate >=  1) score += 1;

    // 금 가격: 상승 = 안전자산 선호 = 리스크오프 (-1 ~ +1)
    if      (goldRate >= 1)  score -= 1;
    else if (goldRate <= -1) score += 1;

    // ── 리스크 판정 ──
    var riskLabel, riskDetail, strategy;
    if (score >= 4) {
      riskLabel  = "강한 Risk-On (위험선호)";
      riskDetail = "글로벌 투자심리 매우 강함. 주식·코인 전반 상승 우호 환경.";
      strategy   = "위험자산 공격적 비중 확대 가능.\n단 과열 신호에 유의하며 익절 구간 사전 설정.";
    } else if (score >= 2) {
      riskLabel  = "Risk-On 우세";
      riskDetail = "글로벌 투자심리 회복 중. 위험자산 완만한 강세.";
      strategy   = "점진적 비중 확대 가능.\n돌발 악재에 대비한 손절선 유지 필수.";
    } else if (score >= 0) {
      riskLabel  = "중립 (혼조세)";
      riskDetail = "뚜렷한 방향성 없이 시장 관망 국면.";
      strategy   = "현금 비중 유지 또는 소규모 포지션.\n주요 지표 방향 확인 후 대응 권장.";
    } else if (score >= -2) {
      riskLabel  = "Risk-Off 우세";
      riskDetail = "글로벌 불확실성 증가. 위험회피 심리 확산.";
      strategy   = "위험자산 비중 축소 권장.\n달러·금 등 안전자산 방어 비중 확대 고려.";
    } else {
      riskLabel  = "강한 Risk-Off (위험회피)";
      riskDetail = "글로벌 공포 심리 극단적. 자산 전반 하락 압력.";
      strategy   = "위험자산 최소화. 현금·금 비중 최대화.\n섣부른 역매수 금지. 바닥 확인 후 대응.";
    }

    // ── 달러 레이블 ──
    var dolLabel;
    if      (usdkrw >= 1450) dolLabel = "강세(위험회피)";
    else if (usdkrw >= 1400) dolLabel = "다소 강세";
    else if (usdkrw >= 1340) dolLabel = "중립";
    else                     dolLabel = "약세(위험선호)";

    var nSign = nasdaqRate >= 0 ? "+" : "";
    var sSign = spRate     >= 0 ? "+" : "";
    var gSign = goldRate   >= 0 ? "+" : "";

    result += "[ 정세 종합 평가 ]\n";
    result += riskLabel + "  (종합점수 " + (score >= 0 ? "+" : "") + score + ")\n";
    result += riskDetail + "\n\n";
    result += "▸ 달러/원  : " + usdkrw.toFixed(0) + "원  (" + dolLabel + ")\n";
    result += "▸ 나스닥   : " + nSign + nasdaqRate.toFixed(2) + "%\n";
    result += "▸ S&P500   : " + sSign + spRate.toFixed(2) + "%\n";
    result += "▸ 금       : " + gSign + goldRate.toFixed(2) + "%\n\n";
    result += "전략 : " + strategy;
  } catch (e) {
    result += "[ 정세 종합 평가 ]\n조회 실패";
  }

  result += "\n" + ZWS;

  // ── 2. 달러 환율 ─────────────────────────────────────
  result += "■ 달러 환율\n" + hwanyul();
  result += "\n";

  // ── 3. 미국 나스닥 ───────────────────────────────────
  result += "■ 미국 나스닥\n" + nasdaq();
  result += "\n";

  // ── 4. 엔비디아 ─────────────────────────────────────
  result += "■ 엔비디아 (AI 기술주)\n" + jongmok("NVDA");
  result += "\n";

  // ── 5. 글로벌 투자심리 ──────────────────────────────
  result += "■ 글로벌 투자심리\n" + fear();
  result += "\n";

  // ── 6. 글로벌 실시간 이슈 ───────────────────────────
  result += "■ 글로벌 실시간 이슈\n" + silsigan();

  return result;
}

// ── 업비트 상승/하락률 TOP 5 ─────────────────────────
function upbit_top(type) {
  try {
    var data = Utils.getWebText(API_URLS.UPBIT_ALL);
    var coins = data.split('"market":"KRW-');
    var list = [];
    for (var i = 1; i < coins.length; i++) {
      var symbol = coins[i].split('"')[0];
      var rateStr = coins[i].split('"signed_change_rate":')[1];
      if (!rateStr) continue;
      var rate = parseFloat(rateStr.split(',')[0]);
      if (!isNaN(rate)) list.push({ symbol: symbol, rate: rate });
    }
    list.sort(function(a, b) { return type === 'gain' ? b.rate - a.rate : a.rate - b.rate; });
    var label = type === 'gain' ? '상승' : '하락';
    var result = "[ 업비트 " + label + "률 TOP 5 ]\n\n";
    for (var j = 0; j < 5 && j < list.length; j++) {
      result += (j + 1) + ". " + list[j].symbol + " : " + fmtRate(list[j].rate * 100) + "\n";
    }
    return result.trim();
  } catch (e) {
    return "업비트 " + (type === 'gain' ? '상승' : '하락') + "률 정보를 가져올 수 없습니다.";
  }
}

// ── 바이낸스 선물 펀딩비 ─────────────────────────────
function funding_rate() {
  try {
    var btc = Utils.getWebText("https://fapi.binance.com/fapi/v1/premiumIndex?symbol=BTCUSDT");
    var eth = Utils.getWebText("https://fapi.binance.com/fapi/v1/premiumIndex?symbol=ETHUSDT");
    var sol = Utils.getWebText("https://fapi.binance.com/fapi/v1/premiumIndex?symbol=SOLUSDT");

    var btcRate = (parseFloat(btc.split('"lastFundingRate":"')[1].split('"')[0]) * 100).toFixed(4);
    var ethRate = (parseFloat(eth.split('"lastFundingRate":"')[1].split('"')[0]) * 100).toFixed(4);
    var solRate = (parseFloat(sol.split('"lastFundingRate":"')[1].split('"')[0]) * 100).toFixed(4);
    var nextTime = parseInt(btc.split('"nextFundingTime":')[1].split('}')[0].split(',')[0]);
    var minsLeft = Math.floor((nextTime - Date.now()) / 60000);

    function fmtFund(r) { return (parseFloat(r) >= 0 ? "+" : "") + r + "%"; }
    return "[ 바이낸스 선물 펀딩비 ]\n"
         + "BTC : " + fmtFund(btcRate) + "\n"
         + "ETH : " + fmtFund(ethRate) + "\n"
         + "SOL : " + fmtFund(solRate) + "\n"
         + "다음 정산까지 : " + minsLeft + "분\n"
         + "(양수=롱 비용, 음수=숏 비용)";
  } catch (e) {
    return "펀딩비를 가져올 수 없습니다. (바이낸스 API 확인 필요)";
  }
}

// ── 원자재 시세 (오일·금·은) ─────────────────────────
function commodities() {
  try {
    var wti    = fetchYahoo("CL%3DF");   // WTI 원유
    var brent  = fetchYahoo("BZ%3DF");   // 브렌트 원유
    var gold   = fetchYahoo("GC%3DF");   // 금
    var silver = fetchYahoo("SI%3DF");   // 은
    var ng     = fetchYahoo("NG%3DF");   // 천연가스

    function line(label, d, dec) {
      return label + " : $" + d.cur.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + " (" + fmtRate(d.rate) + ")\n";
    }
    return "[ 원자재 시세 ]\n\n"
         + line("WTI 원유  ", wti,    2)
         + line("브렌트 원유", brent,  2)
         + line("금 (Gold) ", gold,   0)
         + line("은 (Silver)", silver, 2)
         + line("천연가스  ", ng,     3).trim();
  } catch (e) {
    return "원자재 시세를 가져올 수 없습니다. (Yahoo Finance 확인 필요)";
  }
}

// ── 미국 국채 수익률 ──────────────────────────────────
function bonds() {
  try {
    var t2  = fetchYahoo("%5EIRX");   // 13주 (단기)
    var t5  = fetchYahoo("%5EFVX");   // 5년
    var t10 = fetchYahoo("%5ETNX");   // 10년
    var t30 = fetchYahoo("%5ETYX");   // 30년

    return "[ 미국 국채 수익률 ]\n\n"
         + "단기(13W) : " + t2.cur.toFixed(2) + "% (" + fmtRate(t2.rate) + ")\n"
         + "5년       : " + t5.cur.toFixed(2) + "% (" + fmtRate(t5.rate) + ")\n"
         + "10년      : " + t10.cur.toFixed(2) + "% (" + fmtRate(t10.rate) + ")\n"
         + "30년      : " + t30.cur.toFixed(2) + "% (" + fmtRate(t30.rate) + ")\n"
         + "(수익률 상승 = 달러 강세 압력)";
  } catch (e) {
    return "국채 수익률을 가져올 수 없습니다. (Yahoo Finance 확인 필요)";
  }
}

// ── 주요 통화 환율 모음 ───────────────────────────────
function multi_exchange() {
  try {
    var data = Utils.getWebText("https://api.frankfurter.app/latest?from=USD&to=KRW,JPY,EUR,CNY,GBP");
    var krw = data.split('"KRW":')[1].split(',')[0].split('}')[0].trim();
    var jpy = data.split('"JPY":')[1].split(',')[0].split('}')[0].trim();
    var eur = data.split('"EUR":')[1].split(',')[0].split('}')[0].trim();
    var cny = data.split('"CNY":')[1].split(',')[0].split('}')[0].trim();
    var gbp = data.split('"GBP":')[1].split(',')[0].split('}')[0].trim();

    return "[ 주요 통화 환율 (USD 기준) ]\n\n"
         + "원화  (KRW) : " + parseFloat(krw).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "원\n"
         + "엔화  (JPY) : " + parseFloat(jpy).toFixed(2) + "¥\n"
         + "유로  (EUR) : " + parseFloat(eur).toFixed(4) + "€\n"
         + "위안  (CNY) : " + parseFloat(cny).toFixed(4) + "¥\n"
         + "파운드(GBP) : " + parseFloat(gbp).toFixed(4) + "£";
  } catch (e) {
    return "환율 정보를 가져올 수 없습니다. (frankfurter.app 확인 필요)";
  }
}

// ── 미국 주요 기술주 ─────────────────────────────────
function major_stocks() {
  try {
    var stocks = [
      ["%5EGSPC", "S&P500 "],
      ["NVDA",    "엔비디아"],
      ["TSLA",    "테슬라 "],
      ["AAPL",    "애플   "],
      ["MSFT",    "마소   "],
      ["AMZN",    "아마존 "],
      ["META",    "메타   "],
      ["GOOG",    "구글   "]
    ];
    var result = "[ 미국 주요 기술주 ]\n\n";
    for (var i = 0; i < stocks.length; i++) {
      try {
        var d = fetchYahoo(stocks[i][0]);
        result += stocks[i][1] + " : $" + d.cur.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                + " (" + fmtRate(d.rate) + ")\n";
      } catch (e) {
        result += stocks[i][1] + " : 조회 실패\n";
      }
    }
    return result.trim();
  } catch (e) {
    return "기술주 정보를 가져올 수 없습니다.";
  }
}

// ── BTC 해시레이트 & 채굴 난이도 ─────────────────────
function btc_hash() {
  try {
    var hashRate   = parseFloat(Utils.getWebText("https://blockchain.info/q/hashrate"));
    var difficulty = parseFloat(Utils.getWebText("https://blockchain.info/q/getdifficulty"));
    var blockCount = parseInt(Utils.getWebText("https://blockchain.info/q/getblockcount"));
    var hashEH = (hashRate / 1e9).toFixed(2);  // GH/s → EH/s

    return "[ BTC 네트워크 현황 ]\n"
         + "해시레이트 : " + hashEH + " EH/s\n"
         + "채굴 난이도 : " + (difficulty / 1e12).toFixed(2) + "T\n"
         + "현재 블록  : " + blockCount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  } catch (e) {
    return "BTC 네트워크 정보를 가져올 수 없습니다. (blockchain.info 확인 필요)";
  }
}

// ── 현재 날짜 / 시간 ─────────────────────────────────
function now_time() {
  var d = new Date();
  var days = ["일", "월", "화", "수", "목", "금", "토"];
  var h = d.getHours();
  var m = d.getMinutes();
  var ampm = h < 12 ? "오전" : "오후";
  h = h % 12 || 12;
  return "[ 현재 시각 ]\n"
       + d.getFullYear() + "년 "
       + (d.getMonth() + 1) + "월 "
       + d.getDate() + "일 "
       + "(" + days[d.getDay()] + "요일)\n"
       + ampm + " " + h + "시 "
       + (m < 10 ? "0" : "") + m + "분";
}

// ── 세계 주요 도시 시간 ──────────────────────────────
function world_time() {
  var now = new Date();
  var utc = now.getTime() + now.getTimezoneOffset() * 60000;
  // [도시명, UTC 오프셋, 구분선여부]
  var cities = [
    ["서울 / 도쿄",  9],
    ["베이징 / 싱가포르", 8],
    ["두바이",       4],
    ["모스크바",     3],
    ["파리 / 베를린", 2],
    ["런던",         1],
    ["뉴욕",        -4],
    ["시카고",      -5],
    ["LA / 밴쿠버", -7]
  ];
  var result = "[ 세계 주요 도시 시간 ]\n(서머타임 미반영)\n\n";
  for (var i = 0; i < cities.length; i++) {
    var ct = new Date(utc + cities[i][1] * 3600000);
    var ch = ct.getUTCHours();
    var cm = ct.getUTCMinutes();
    var ap = ch < 12 ? "AM" : "PM";
    ch = ch % 12 || 12;
    result += cities[i][0] + " : "
            + (ch < 10 ? "0" + ch : ch) + ":"
            + (cm < 10 ? "0" + cm : cm) + " " + ap + "\n";
  }
  return result.trim();
}

// ── 서울 3일 날씨 예보 ────────────────────────────────
function weekly_weather() {
  try {
    var data = Utils.getWebText("https://wttr.in/Seoul?format=j1");
    var result = "[ 서울 3일 날씨 예보 ]\n\n";
    var dayLabels = ["오늘", "내일", "모레"];

    // weather 배열 파싱
    var weatherBlock = data.split('"weather":')[1];
    var entries = weatherBlock.split('{"date"');

    for (var i = 0; i < 3 && i <= entries.length; i++) {
      var part = i === 0 ? entries[0] : ('{"date"' + entries[i]);
      var date  = part.split('"date":"')[1].split('"')[0];
      var maxC  = part.split('"maxtempC":"')[1].split('"')[0];
      var minC  = part.split('"mintempC":"')[1].split('"')[0];
      var desc  = "";
      if (part.indexOf('"lang_ko"') !== -1) {
        desc = part.split('"lang_ko"')[1].split('"value":"')[1].split('"')[0];
      }
      // 평균 강수량
      var rain = "0";
      if (part.indexOf('"hourly"') !== -1) {
        var hourlyBlock = part.split('"hourly"')[1];
        var total = 0, cnt = 0;
        var hParts = hourlyBlock.split('"precipMM":"');
        for (var j = 1; j < hParts.length; j++) {
          total += parseFloat(hParts[j].split('"')[0]);
          cnt++;
        }
        rain = (total).toFixed(1);
      }
      result += dayLabels[i] + " (" + date + ")\n"
              + "  날씨 : " + desc + "\n"
              + "  최고 " + maxC + "°C / 최저 " + minC + "°C\n"
              + "  강수 : " + rain + "mm\n\n";
    }
    return result.trim();
  } catch (e) {
    return "날씨 예보를 가져올 수 없습니다. (wttr.in 확인 필요)";
  }
}

// ── 서울 미세먼지 / 대기질 ──────────────────────────
function air_quality() {
  try {
    var data = Utils.getWebText("https://api.waqi.info/feed/seoul/?token=demo");
    var aqi  = data.split('"aqi":')[1].split(',')[0].replace(/[^0-9]/g, '');
    var pm25 = data.split('"pm25":{')[1].split('"v":')[1].split('}')[0].trim();
    var pm10 = data.split('"pm10":{')[1].split('"v":')[1].split('}')[0].trim();
    var o3   = data.indexOf('"o3":{')   !== -1 ? data.split('"o3":{')[1].split('"v":')[1].split('}')[0].trim() : "-";
    var aqiNum = parseInt(aqi);

    var level;
    if      (aqiNum <= 50)  level = "좋음";
    else if (aqiNum <= 100) level = "보통";
    else if (aqiNum <= 150) level = "민감군 주의";
    else if (aqiNum <= 200) level = "나쁨";
    else if (aqiNum <= 300) level = "매우 나쁨";
    else                    level = "위험";

    return "[ 서울 대기질 (AQICN) ]\n"
         + "AQI    : " + aqi + " - " + level + "\n"
         + "PM2.5  : " + pm25 + " μg/m³\n"
         + "PM10   : " + pm10 + " μg/m³\n"
         + "오존   : " + o3;
  } catch (e) {
    return "대기질 정보를 가져올 수 없습니다. (AQICN 확인 필요)";
  }
}

// ── 로또 번호 생성 ────────────────────────────────────
function lotto() {
  var nums = [];
  while (nums.length < 6) {
    var n = Math.floor(Math.random() * 45) + 1;
    if (nums.indexOf(n) === -1) nums.push(n);
  }
  nums.sort(function(a, b) { return a - b; });
  var bonus = Math.floor(Math.random() * 45) + 1;
  while (nums.indexOf(bonus) !== -1) {
    bonus = Math.floor(Math.random() * 45) + 1;
  }
  return "[ 로또 번호 생성 ]\n\n"
       + nums.join("  ") + "\n\n"
       + "보너스 : " + bonus + "\n"
       + "(당첨 책임 못짐)";
}

// ── 오늘의 명언 (zenquotes.io) ────────────────────────
function quote_of_day() {
  try {
    var data = Utils.getWebText("https://zenquotes.io/api/random");
    var q = data.split('"q":"')[1].split('"')[0];
    var a = data.split('"a":"')[1].split('"')[0];
    return "[ 오늘의 명언 ]\n\n\"" + q + "\"\n\n- " + a;
  } catch (e) {
    return "명언을 가져올 수 없습니다. (zenquotes.io 확인 필요)";
  }
}

// ── 주사위 & 동전 ─────────────────────────────────────
function roll_dice() {
  var result = Math.floor(Math.random() * 6) + 1;
  var faces = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  return "[ 주사위 ]\n" + faces[result] + " " + result + "이(가) 나왔습니다!";
}

function coin_flip() {
  return "[ 동전 던지기 ]\n" + (Math.random() < 0.5 ? "앞면 (Heads) 🙂" : "뒷면 (Tails) 🙃");
}

// ── 한국 증시 지수 ───────────────────────────────────
function korean_market() {
  try {
    var result = "[ 한국 증시 ]\n\n";

    var kospi = fetchYahoo("%5EKS11");
    result += "KOSPI  : " + kospi.cur.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
            + " (" + fmtRate(kospi.rate) + ")\n";

    var kosdaq = fetchYahoo("%5EKQ11");
    result += "KOSDAQ : " + kosdaq.cur.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
            + " (" + fmtRate(kosdaq.rate) + ")\n\n";

    result += hwanyul();

    return result.trim();
  } catch (e) {
    return "한국 증시 정보를 가져올 수 없습니다. (Yahoo Finance 확인 필요)";
  }
}

// ── 주요 한국 주식 (시총 상위 10) ─────────────────────
function korean_stocks() {
  var stocks = [
    ["005930.KS", "삼성전자  "],
    ["000660.KS", "SK하이닉스"],
    ["373220.KS", "LG에너지솔"],
    ["207940.KS", "삼성바이오 "],
    ["005380.KS", "현대차    "],
    ["000270.KS", "기아      "],
    ["005490.KS", "POSCO홀딩 "],
    ["035420.KS", "NAVER    "],
    ["035720.KS", "카카오    "],
    ["068270.KS", "셀트리온  "]
  ];
  var result = "[ 주요 한국 주식 ]\n\n";
  for (var i = 0; i < stocks.length; i++) {
    try {
      var d = fetchYahoo(stocks[i][0]);
      result += stocks[i][1] + " : "
              + d.cur.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
              + "원 (" + fmtRate(d.rate) + ")\n";
    } catch (e) {
      result += stocks[i][1] + " : 조회 실패\n";
    }
  }
  return result.trim();
}

// ── 코스피/코스닥 상승·하락 TOP 5 (네이버 파이낸스) ──
function kospi_top(market, type) {
  try {
    var sosok = market === 'KOSDAQ' ? 1 : 0;
    var url = "https://finance.naver.com/sise/sise_"
            + (type === 'rise' ? 'rise' : 'fall')
            + ".nhn?sosok=" + sosok;

    var data = Utils.getWebText(url);
    var parts = data.split('main.naver?code=');
    var marketLabel = market === 'KOSDAQ' ? '코스닥' : '코스피';
    var typeLabel   = type === 'rise' ? '상승' : '하락';
    var result = "[ " + marketLabel + " " + typeLabel + " TOP 5 ]\n\n";
    var count = 0;

    for (var i = 1; i < parts.length && count < 5; i++) {
      var chunk = parts[i];

      // 종목명 추출
      var name = chunk.split('">')[1];
      if (!name) continue;
      name = name.split('<')[0].trim();
      if (!name || name.length < 1 || name.length > 15) continue;

      // 등락률 추출
      var spanClass = type === 'rise' ? '"up"' : '"down"';
      var spanIdx = chunk.indexOf('<span class=' + spanClass + '>');
      if (spanIdx === -1) continue;
      var rateVal = chunk.slice(spanIdx).split('>')[1].split('<')[0].trim();
      if (!rateVal || isNaN(parseFloat(rateVal))) continue;

      // 현재가 추출 (첫 번째 number 클래스)
      var priceIdx = chunk.indexOf('class="number">');
      var price = "";
      if (priceIdx !== -1) {
        price = chunk.slice(priceIdx).split('>')[1].split('<')[0].trim();
      }

      count++;
      var sign = type === 'rise' ? '+' : '-';
      result += count + ". " + name + "\n"
              + "   " + price + "원 / " + sign + rateVal + "%\n";
    }

    if (count === 0) return marketLabel + " " + typeLabel + " : 데이터를 파싱할 수 없습니다.\n네이버 파이낸스 구조 변경을 확인하세요.";
    return result.trim();
  } catch (e) {
    return (market === 'KOSDAQ' ? '코스닥' : '코스피') + " 정보를 가져올 수 없습니다. (네이버 파이낸스 확인 필요)";
  }
}

// ── 코인 뉴스 (CryptoCompare) ────────────────────────
function coin_news() {
  try {
    var data = Utils.getWebText("https://min-api.cryptocompare.com/data/v2/news/?lang=EN&sortOrder=latest");
    var items = data.split("\"title\":\"");
    var result = "[ 코인 뉴스 ]\n\n";
    for (var i = 1; i <= 6 && i < items.length; i++) {
      var title = items[i].split("\"")[0];
      var source = items[i].split("\"name\":\"")[1] ? items[i].split("\"name\":\"")[1].split("\"")[0] : "";
      result += i + ". " + title + "\n   (" + source + ")\n\n";
    }
    return result.trim();
  } catch (e) {
    return "코인 뉴스를 가져올 수 없습니다. (CryptoCompare 확인 필요)";
  }
}

// ── BTC 반감기 카운트다운 ─────────────────────────────
function halving() {
  try {
    var blockCount = parseInt(Utils.getWebText("https://blockchain.info/q/getblockcount"));
    var nextHalvingBlock = 1050000;  // 5차 반감기 (2028년 예정)
    var blocksLeft = nextHalvingBlock - blockCount;
    var minutesLeft = blocksLeft * 10;  // 블록당 평균 10분
    var daysLeft = Math.floor(minutesLeft / 1440);
    var hoursLeft = Math.floor((minutesLeft % 1440) / 60);

    return "[ BTC 반감기 ]\n"
         + "현재 블록 : " + blockCount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "\n"
         + "다음 반감기 블록 : " + nextHalvingBlock.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "\n"
         + "남은 블록 수 : " + blocksLeft.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "\n"
         + "예상 남은 기간 : 약 " + daysLeft + "일 " + hoursLeft + "시간\n"
         + "(블록 평균 10분 기준)";
  } catch (e) {
    return "반감기 정보를 가져올 수 없습니다. (blockchain.info 확인 필요)";
  }
}

// ── 글로벌 코인 시장 시가총액 ──────────────────────────
function market_cap() {
  try {
    var data = Utils.getWebText("https://api.coingecko.com/api/v3/global");
    var totalMcap = data.split("\"total_market_cap\"")[1].split("\"usd\":")[1].split(",")[0].trim();
    var totalVol  = data.split("\"total_volume\"")[1].split("\"usd\":")[1].split(",")[0].trim();
    var mcapChg   = data.split("\"market_cap_change_percentage_24h_usd\":")[1].split(",")[0].trim();

    var mcapT = (parseFloat(totalMcap) / 1e12).toFixed(3);
    var volB  = (parseFloat(totalVol)  / 1e9).toFixed(0);
    var chg   = parseFloat(mcapChg).toFixed(2);
    var sign  = chg >= 0 ? "+" : "";

    return "[ 글로벌 코인 시장 ]\n"
         + "전체 시가총액 : $" + mcapT + "조\n"
         + "24h 거래량   : $" + parseInt(volB).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + "억\n"
         + "시총 변동(24h): " + sign + chg + "%";
  } catch (e) {
    return "글로벌 시총 정보를 가져올 수 없습니다. (CoinGecko 확인 필요)";
  }
}

// ── Yahoo Finance 공통 헬퍼 ──────────────────────────
function fetchYahoo(symbol) {
  var raw  = Utils.getWebText("https://query1.finance.yahoo.com/v8/finance/chart/" + symbol + "?region=US&lang=en-US");
  var cur  = parseFloat(raw.split("regularMarketPrice")[1].split(",")[0].split("\"")[1].split(":")[1]);
  var prev = parseFloat(raw.split("previousClose")[1].split(",")[0].split("\"")[1].split(":")[1]);
  var rate = ((cur - prev) / prev * 100).toFixed(2);
  return { cur: cur, rate: parseFloat(rate) };
}

function fmtRate(r) { return (r >= 0 ? "+" : "") + r.toFixed(2) + "%"; }

// ── 세계 주요 증시 ────────────────────────────────────
function world_market() {
  try {
    var result = "[ 세계 주요 증시 ]\n\n";

    var sp  = fetchYahoo("%5EGSPC");
    result += "S&P 500  : " + sp.cur.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + " (" + fmtRate(sp.rate) + ")\n";
    var dow = fetchYahoo("%5EDJI");
    result += "DOW      : " + dow.cur.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + " (" + fmtRate(dow.rate) + ")\n";
    var nas = fetchYahoo("%5EIXIC");
    result += "NASDAQ   : " + nas.cur.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + " (" + fmtRate(nas.rate) + ")\n";
    var vix = fetchYahoo("%5EVIX");
    result += "VIX      : " + vix.cur.toFixed(2) + " (" + fmtRate(vix.rate) + ")\n";
    var gold = fetchYahoo("GC%3DF");
    result += "금 (Gold): $" + gold.cur.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + " (" + fmtRate(gold.rate) + ")";

    return result;
  } catch (e) {
    return "세계 증시 정보를 가져올 수 없습니다. (Yahoo Finance 확인 필요)";
  }
}

// ── ETH 가스비 ────────────────────────────────────────
function eth_gas() {
  try {
    var data = Utils.getWebText("https://api.etherscan.io/api?module=gastracker&action=gasoracle");
    var safe     = data.split("\"SafeGasPrice\":\"")[1].split("\"")[0];
    var propose  = data.split("\"ProposeGasPrice\":\"")[1].split("\"")[0];
    var fast     = data.split("\"FastGasPrice\":\"")[1].split("\"")[0];
    var baseFee  = data.split("\"suggestBaseFee\":\"")[1].split("\"")[0];

    return "[ ETH 가스비 (Gwei) ]\n"
         + "기본 수수료 : " + parseFloat(baseFee).toFixed(2) + "\n"
         + "느림  : " + safe + "\n"
         + "보통  : " + propose + "\n"
         + "빠름  : " + fast;
  } catch (e) {
    return "ETH 가스비를 가져올 수 없습니다. (Etherscan API 확인 필요)";
  }
}

// ── 공포탐욕 7일 추이 ─────────────────────────────────
function fear_trend() {
  try {
    var data = Utils.getWebText("https://api.alternative.me/fng/?limit=7");
    var items = data.split("},{");
    var result = "[ 공포탐욕 7일 추이 ]\n\n";
    for (var i = 0; i < 7 && i < items.length; i++) {
      var val = items[i].split("\"value\":\"")[1].split("\"")[0];
      var cls = items[i].split("\"value_classification\":\"")[1].split("\"")[0];
      var ts  = parseInt(items[i].split("\"timestamp\":\"")[1].split("\"")[0]) * 1000;
      var d   = new Date(ts);
      var dateStr = (d.getMonth() + 1) + "/" + d.getDate();
      var bar = parseInt(val) >= 50 ? "▲" : "▼";
      result += dateStr + " " + bar + " " + val + "  " + cls + "\n";
    }
    return result.trim();
  } catch (e) {
    return "공포탐욕 추이를 가져올 수 없습니다. (alternative.me 확인 필요)";
  }
}

function current_situation() {
  // 구분선용 Zero-Width Space 블록 (카카오톡 가독성용)
  var ZWS = "\u200b".repeat(800) + "\n";

  var result = "";

  // ── 1. 시장 종합 평가 (최상단) ──────────────────────
  try {
    // 공포탐욕지수
    var fngData = Utils.getWebText("https://api.alternative.me/fng/?limit=1");
    var fngValue = parseInt(fngData.split("\"value\"")[1].split(",")[0].replace(/[^0-9]/g, ''));

    // BTC 24h 등락률 (바이낸스)
    var btc24Data = Utils.getWebText("https://api.binance.com/api/v3/ticker/24hr?symbol=BTCUSDT");
    var btcRate = parseFloat(btc24Data.split('"priceChangePercent":"')[1].split('"')[0]);

    // 롱숏 비율
    var lsData = Utils.getWebText(API_URLS.BINANCE_LONGSHORT);
    var lsRatio = parseFloat(lsData.split('"longShortRatio":"')[1].split('"')[0]);

    // 김치프리미엄
    var upbitBtcData = Utils.getWebText("https://api.upbit.com/v1/ticker?markets=KRW-BTC");
    var upbitBtcPrice = parseFloat(upbitBtcData.split('"trade_price":')[1].split(',')[0]);
    var binanceBtcPrice = parseFloat(Utils.getWebText(API_URLS.BINANCE_BTC).split('"price":"')[1].split('"')[0]);
    var fxRaw = Utils.getWebText(API_URLS.NAVER_EXCHANGE);
    var usdkrwForKimp = parseFloat(fxRaw.split("},")[1].split("subValue")[1].split("currencyUnit")[0].split(":")[1].split("원")[0].replace(/,/g, ''));
    var kimpRate = (upbitBtcPrice - binanceBtcPrice * usdkrwForKimp) / (binanceBtcPrice * usdkrwForKimp) * 100;

    // ── 점수 계산 (범위: -6 ~ +6) ──
    var score = 0;

    // FNG 점수 (-2 ~ +2)
    if      (fngValue <= 20) score -= 2;
    else if (fngValue <= 40) score -= 1;
    else if (fngValue <= 60) score += 0;
    else if (fngValue <= 80) score += 1;
    else                     score += 2;

    // BTC 24h 등락 점수 (-2 ~ +2)
    if      (btcRate <= -5) score -= 2;
    else if (btcRate <   0) score -= 1;
    else if (btcRate <   3) score += 1;
    else                    score += 2;

    // 롱숏 비율 점수 (-1 ~ +1)
    if      (lsRatio < 0.9) score -= 1;
    else if (lsRatio > 1.1) score += 1;

    // 김치프리미엄 점수 (-1 ~ +1)
    if      (kimpRate < 0) score -= 1;
    else if (kimpRate > 2) score += 1;

    // ── 장세 등급 판정 ──
    var grade, strategy;
    if (score >= 4) {
      grade    = "강세장";
      strategy = "상승 모멘텀 강함. 단기 추격 매수 가능하나\n분할 전략 권장. 고점 경계하며 익절 구간 설정.";
    } else if (score >= 2) {
      grade    = "약한 강세";
      strategy = "매수 우위 환경이나 확신은 약함.\n분할 매수로 비중 확대 고려. 손절선 설정 필수.";
    } else if (score >= 0) {
      grade    = "중립 횡보";
      strategy = "뚜렷한 방향성 없음. 관망 또는 소규모 포지션.\n돌파 방향 확인 후 진입 권장.";
    } else if (score >= -2) {
      grade    = "약한 약세";
      strategy = "매도 우위 환경. 신규 매수 자제.\n보유 포지션 리스크 관리. 반등 시 분할 익절.";
    } else {
      grade    = "강한 하락장";
      strategy = "시장 전반 위험 신호. 포지션 최소화 또는 관망.\n바닥 확인 전 매수 금지.";
    }

    // ── 보조 레이블 ──
    var fngLabel;
    if      (fngValue <= 20) fngLabel = "극단적공포";
    else if (fngValue <= 40) fngLabel = "공포";
    else if (fngValue <= 60) fngLabel = "중립";
    else if (fngValue <= 80) fngLabel = "탐욕";
    else                     fngLabel = "극단적탐욕";

    var lsLabel  = lsRatio >= 1 ? "롱우세" : "숏우세";
    var btcSign  = btcRate  >= 0 ? "+" : "";
    var kimpSign = kimpRate >= 0 ? "+" : "";

    result += "[ 시장 종합 평가 ]\n";
    result += "장세 : " + grade + "  (종합점수 " + (score >= 0 ? "+" : "") + score + ")\n\n";
    result += "▸ 공포탐욕  : " + fngValue + "  (" + fngLabel + ")\n";
    result += "▸ BTC 24h  : " + btcSign + btcRate.toFixed(2) + "%\n";
    result += "▸ 롱숏비율 : " + lsRatio.toFixed(2) + "  (" + lsLabel + ")\n";
    result += "▸ 김치프리 : " + kimpSign + kimpRate.toFixed(2) + "%\n\n";
    result += "전략 : " + strategy;
  } catch (e) {
    result += "[ 시장 종합 평가 ]\n조회 실패";
  }

  result += "\n" + ZWS;

  // ── 2. 비트코인 해외 시세 ───────────────────────────
  result += "■ 비트코인 (해외)\n" + binance_full();
  result += "\n";

  // ── 3. 공포탐욕지수 ─────────────────────────────────
  result += "■ " + fear();
  result += "\n";

  // ── 4. 도미넌스 ─────────────────────────────────────
  result += "■ " + domi();
  result += "\n";

  // ── 5. 롱숏 비율 ────────────────────────────────────
  result += "■ 롱숏비율\n" + sun_rait();
  result += "\n";

  // ── 6. 김치프리미엄 ─────────────────────────────────
  result += "■ 김치프리미엄\n" + kimp("btc");
  result += "\n";

  // ── 7. 주요 코인 등락 ───────────────────────────────
  result += "■ 주요 코인 등락\n" + upbit_all_rate();

  return result;
}

function response(room, msg, sender, isGroupChat, replier, imageDB, packageName) {
  const commandHandlers = {
    "시세": () => {
      try {
        const result = `Gateio 시세 \n${gate_io_price("ATOLO_USDT")}`;
        return result;
      } catch (error) {
        return "시세 정보를 가져오는 중 오류가 발생했습니다.";
      }
    },
    "비트등락": () => rate_c("btc"),
    "김프": () => kimp("btc"),
    "장세": (sender) => jangse(sender),
    "바낸": () => binance_full(),
    "케이": () => binance(),
    "선": () => sun_rait(),
    "K": () => binance(),
    "E": () => binance_e(),
    "믿": () => `${binance()} // ${binance_e()}`,
    "이더등락": () => rate_c("eth"),
    "공포지수": () => fear(),
    "트럼프": () => rate_c("trump"),
    "솔라나등락": () => rate_c("sol"),
    "리플등락": () => rate_c("xrp"),
    "도지등락": () => rate_c("doge"),
    "나닥": () => nasdaq(),
    "날씨": () => weather(),
    "엔비디아": () => jongmok("NVDA"),
    "삼전등락": () => jongmok_kr("005930.KS"),
    "애플": () => jongmok("AAPL"),
    "출석": (sender) => attendance(sender),
    "석우": () => seokwoo(),
    "운세": (sender) => attendance(sender),
    "올코": (sender) => allco(sender),
    "뭐먹": (sender) => muk(sender),
    "코디": (sender) => codi(sender),
    "퇴근": () => "오늘도 수고!",
    "방제": (room, sender) => `${room},${sender}`,
    "상세뉴스": () => coinpan_info(),
    "뉴스": () => silsigan(),
    "공포": () => gongpo(),
    "정보": () => choi_sin(),
    "도미": () => domi(),
    "달러": () => hwanyul(),
    "맫": () => {
      replier.reply("시장 데이터 조회 중... 잠시만 기다려주세요.");
      return current_situation();
    },
    "목": () => {
      replier.reply("세계 정세 조회 중... 잠시만 기다려주세요.");
      return jeongse();
    },
    "코뉴": () => coin_news(),
    "반감기": () => halving(),
    "시총": () => market_cap(),
    "증시": () => {
      replier.reply("세계 증시 조회 중... 잠시만 기다려주세요.");
      return world_market();
    },
    "가스": () => eth_gas(),
    "공포추이": () => fear_trend(),
    "상승": () => upbit_top('gain'),
    "하락": () => upbit_top('loss'),
    "펀딩": () => funding_rate(),
    "원자재": () => {
      replier.reply("원자재 시세 조회 중...");
      return commodities();
    },
    "채권": () => bonds(),
    "환율모음": () => multi_exchange(),
    "기술주": () => {
      replier.reply("기술주 조회 중... 잠시만 기다려주세요.");
      return major_stocks();
    },
    "해시": () => btc_hash(),
    "한국증시": () => korean_market(),
    "국내주": () => {
      replier.reply("국내 주요 주식 조회 중... 잠시만 기다려주세요.");
      return korean_stocks();
    },
    "코스피상승": () => kospi_top('KOSPI',  'rise'),
    "코스피하락": () => kospi_top('KOSPI',  'fall'),
    "코스닥상승": () => kospi_top('KOSDAQ', 'rise'),
    "코스닥하락": () => kospi_top('KOSDAQ', 'fall'),
    "지금": () => now_time(),
    "세계시간": () => world_time(),
    "주간날씨": () => weekly_weather(),
    "미세먼지": () => air_quality(),
    "로또": () => lotto(),
    "명언": () => quote_of_day(),
    "주사위": () => roll_dice(),
    "동전": () => coin_flip(),
    "명령어": () => `[ 시세 관련 ]\n비트등락, 이더등락, 솔라나등락,\n리플등락, 도지등락, 등락\nK, E, 케이, 바낸, 김프\n촉, 통, 각 코인 이름\n\n[ 코인 시장 분석 ]\n맫, 목, 상승, 하락\n선, 펀딩, 공포지수, 공포추이\n도미, 시총, 반감기, 해시\n\n[ 한국 주식 ]\n한국증시, 국내주\n코스피상승, 코스피하락\n코스닥상승, 코스닥하락\n삼전등락\n\n[ 글로벌 경제 ]\n증시, 기술주, 채권, 원자재\n나닥, 엔비디아, 애플\n달러, 환율모음\n\n[ 뉴스 ]\n뉴스, 상세뉴스, 정보, 코뉴\n\n[ 날씨 / 생활 ]\n날씨, 주간날씨, 미세먼지\n지금, 세계시간, 가스\n\n[ 재미 ]\n장세, 출석, 운세, 올코,\n뭐먹, 코디, 로또, 명언\n주사위, 동전, 퇴근`,
    "통": () => `${rate_c("btc")}\n\n${upbit_all_price()}`,
    "촉": () => upbit_all_price(),
    "등락": () => upbit_all_rate()
  };

  // 코인 명령어 동적 생성
  const coinCommands = {};
  cname.forEach(coin => {
    coinCommands[coin.toLowerCase()] = () => upbit_price(`KRW-${coin}`);
  });

  // 모든 명령어 병합
  Object.assign(commandHandlers, coinCommands);

  const handler = commandHandlers[msg.toLowerCase()];
  if (handler) {
    try {
      const result = handler(sender, room);
      replier.reply(result);
    } catch (error) {
      replier.reply("명령어 처리 중 오류가 발생했습니다.");
    }
  }
}

//아래 4개의 메소드는 액티비티 화면을 수정할때 사용됩니다.
function onCreate(savedInstanceState, activity) {
  var textView = new android.widget.TextView(activity);
  textView.setText("Hello, World!");
  textView.setTextColor(android.graphics.Color.DKGRAY);
  activity.setContentView(textView);
}

function onStart(activity) {}

function onResume(activity) {}

function onPause(activity) {}

function onStop(activity) {}
