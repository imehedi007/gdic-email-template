/**
 * SMS Segment & Character Calculator
 * Accurately calculates SMS length, encoding type (GSM 7-bit vs Unicode/UCS-2),
 * segment thresholds, and estimated SMS cost multiplier.
 */

// Basic GSM 7-bit character set check
const GSM_7BIT_CHAR_REGEX = /^[A-Za-z0-9 \r\n@£$¥èéùìòÇØøÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ!"#%&'()*+,\-./:;<=>?¡¿äöñüà]*$/;

export function analyzeSmsMessage(text) {
  if (!text) {
    return {
      charCount: 0,
      encoding: "GSM 7-bit",
      maxPerSegment: 160,
      segments: 0,
      remainingChars: 160,
      isUnicode: false
    };
  }

  const isGsm = GSM_7BIT_CHAR_REGEX.test(text);
  const charCount = text.length;
  const isUnicode = !isGsm;

  let singleSegmentMax = isUnicode ? 70 : 160;
  let multiSegmentMax = isUnicode ? 67 : 153;

  let segments = 1;
  let remainingChars = 0;

  if (charCount <= singleSegmentMax) {
    segments = 1;
    remainingChars = singleSegmentMax - charCount;
  } else {
    segments = Math.ceil(charCount / multiSegmentMax);
    const currentSegmentCap = segments * multiSegmentMax;
    remainingChars = currentSegmentCap - charCount;
  }

  return {
    charCount,
    encoding: isUnicode ? "Unicode (UCS-2)" : "GSM 7-bit",
    maxPerSegment: segments === 1 ? singleSegmentMax : multiSegmentMax,
    segments,
    remainingChars,
    isUnicode
  };
}
