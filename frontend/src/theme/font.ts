import { getUISize } from "@styles/helpers";

export const FONTFAMILY = {
  REGULAR: "InterRegular",
  MEDIUM: "InterMedium",
  SEMIBOLD: "InterSemiBold",
  BOLD: "InterBold",
};

export const FONTSIZES = {
  H1: getUISize(6), // 48px
  H2: getUISize(5), // 40px
  H3: getUISize(4), // 32px
  H4: getUISize(3.5), // 28px
  H5: 23, // 23px
  TITLE1: getUISize(2.375), // 19px
  TITLE2: getUISize(2), // 16px
  BODY: 13, // 13px
  CAPTION: 11, // 11px
  SUBCAPTION: getUISize(1), // 8px
};
