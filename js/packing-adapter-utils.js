const packingAdapterUtils = (() => {
  const destinationPlugTypes = [
    { match: /\b(?:japan|tokyo|osaka|kyoto|sapporo|fukuoka)\b|日本|東京|大阪|京都|札幌|福岡/i, types: ['A', 'B'] },
    { match: /\b(?:south korea|korea|seoul|busan|jeju)\b|韓國|首爾|釜山|濟州/i, types: ['C', 'F'] },
    { match: /\b(?:united states|u\.?s\.?a?\.?|canada|mexico|taiwan|taipei|philippines|manila)\b|台灣|臺灣|台北|臺北|菲律賓|馬尼拉/i, types: ['A', 'B'] },
    { match: /\b(?:united kingdom|u\.?k\.?|britain|england|scotland|wales|london|ireland|dublin|hong kong|singapore|malaysia|uae|dubai|abu dhabi)\b|英國|倫敦|愛爾蘭|香港|新加坡|馬來西亞|阿聯酋|杜拜/i, types: ['G'] },
    { match: /\b(?:china|beijing|shanghai|guangzhou)\b|中國|北京|上海|廣州/i, types: ['A', 'C', 'I'] },
    { match: /\b(?:australia|sydney|melbourne|new zealand|auckland)\b|澳洲|雪梨|墨爾本|紐西蘭|奧克蘭/i, types: ['I'] },
    { match: /\b(?:india|mumbai|delhi)\b|印度|孟買|德里/i, types: ['C', 'D', 'M'] },
    { match: /\b(?:south africa|johannesburg)\b|南非|約翰尼斯堡/i, types: ['C', 'M', 'N'] },
    { match: /\b(?:thailand|bangkok|vietnam|hanoi|ho chi minh|indonesia|bali|jakarta)\b|泰國|曼谷|越南|河內|胡志明|印尼|峇里島|雅加達/i, types: ['A', 'B', 'C'] },
    { match: /\b(?:france|paris|germany|berlin|spain|madrid|portugal|lisbon|netherlands|amsterdam|belgium|brussels|austria|vienna|sweden|stockholm|norway|oslo|finland|helsinki|greece|athens|poland|warsaw|czechia|prague|hungary|budapest|romania|bucharest|russia|moscow|turkey|istanbul|indonesia)\b|法國|巴黎|德國|柏林|西班牙|馬德里|葡萄牙|里斯本|荷蘭|阿姆斯特丹|比利時|布魯塞爾|奧地利|維也納|瑞典|斯德哥爾摩|挪威|奧斯陸|芬蘭|赫爾辛基|希臘|雅典|波蘭|華沙|捷克|布拉格|匈牙利|布達佩斯|羅馬尼亞|布加勒斯特|俄羅斯|莫斯科|土耳其|伊斯坦堡/i, types: ['C', 'F'] },
    { match: /\b(?:italy|rome|milan)\b|義大利|意大利|羅馬|米蘭/i, types: ['C', 'F', 'L'] },
    { match: /\b(?:switzerland|zurich|geneva)\b|瑞士|蘇黎世|日內瓦/i, types: ['C', 'J'] },
    { match: /\bdenmark\b|丹麥/i, types: ['C', 'K'] },
    { match: /\b(?:brazil|sao paulo|rio de janeiro)\b|巴西|聖保羅|里約/i, types: ['C', 'N'] },
    { match: /\b(?:argentina|buenos aires)\b|阿根廷|布宜諾斯艾利斯/i, types: ['C', 'I'] },
    { match: /\b(?:israel|tel aviv|jerusalem)\b|以色列|特拉維夫|耶路撒冷/i, types: ['C', 'H'] },
    { match: /\b(?:chile|santiago)\b|智利|聖地牙哥/i, types: ['C', 'L'] },
  ];

  function getTravelAdapterTypes(destination, guidance) {
    const guidanceText = `${guidance?.title || ''} ${guidance?.details || ''}`
      .replace(/,\s*and\s+([a-o])\b/gi, ' and $1');
    const mentionedTypes = guidanceText.match(/\btypes?\s*:?\s*([a-o](?:(?:\s*\/\s*|\s*,\s*|\s+and\s+|\s*&\s*)[a-o])*)/i);
    if (mentionedTypes) {
      return [...new Set(mentionedTypes[1]
        .split(/\s*(?:\/|,|\band\b|&)\s*/i)
        .map((type) => type.trim().match(/^[a-o]$/i)?.[0]?.toUpperCase())
        .filter(Boolean))];
    }

    const text = String(destination || '').normalize('NFKD');
    return destinationPlugTypes.find(({ match }) => match.test(text))?.types || [];
  }

  return { getTravelAdapterTypes };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = packingAdapterUtils;
if (typeof window !== 'undefined') window.packingAdapterUtils = packingAdapterUtils;
